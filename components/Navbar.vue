<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo and Brand -->
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <h1 class="text-2xl font-bold text-purple-600">
              {{ $t('nav.brand') }}
            </h1>
          </div>
        </div>

        <!-- Navigation Links -->
        <div class="hidden md:flex items-center space-x-8">
          <NuxtLink
            to="/"
            class="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors hover-lift"
          >
            {{ $t('nav.home') }}
          </NuxtLink>
          <NuxtLink
            to="/profile"
            class="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors hover-lift"
          >
            {{ $t('nav.profile') }}
          </NuxtLink>
        </div>

        <ChangeLocal />

        <!-- Mobile menu button -->
        <div class="md:hidden">
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-purple-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-500 transition-colors"
            :aria-expanded="mobileMenuOpen"
            aria-controls="mobile-menu"
          >
            <span class="sr-only">Open main menu</span>
            <!-- Icon when menu is closed -->
            <svg
              v-if="!mobileMenuOpen"
              class="block h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <!-- Icon when menu is open -->
            <svg
              v-else
              class="block h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile menu -->
    <div
      v-show="mobileMenuOpen"
      id="mobile-menu"
      class="md:hidden bg-white border-t border-gray-200 shadow-lg animate-slide-in-down"
    >
      <div class="px-2 pt-2 pb-3 space-y-1">
        <!-- Mobile Navigation Links -->
        <NuxtLink
          to="/"
          class="text-gray-700 hover:text-purple-600 block px-3 py-2 rounded-md text-base font-medium transition-colors hover:bg-gray-50"
          @click="mobileMenuOpen = false"
        >
          {{ $t('nav.home') }}
        </NuxtLink>
        <NuxtLink
          to="/profile"
          class="text-gray-700 hover:text-purple-600 block px-3 py-2 rounded-md text-base font-medium transition-colors hover:bg-gray-50"
          @click="mobileMenuOpen = false"
        >
          {{ $t('nav.profile') }}
        </NuxtLink>
      </div>

      <!-- Mobile Language Switcher -->
      <div class="px-4 py-3 border-t border-gray-200">
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium text-gray-700">{{
            $t('nav.language')
          }}</span>
          <div class="flex items-center space-x-2">
            <NuxtLink
              :to="switchLocalePath('en')"
              class="px-3 py-2 text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors rounded-md"
              :class="{ 'text-purple-600 bg-purple-50': $i18n.locale === 'en' }"
              @click="mobileMenuOpen = false"
            >
              English
            </NuxtLink>
            <NuxtLink
              :to="switchLocalePath('ar')"
              class="px-3 py-2 text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors rounded-md"
              :class="{ 'text-purple-600 bg-purple-50': $i18n.locale === 'ar' }"
              @click="mobileMenuOpen = false"
            >
              عربي
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Mobile Auth Buttons -->
      <div class="px-4 py-3 border-t border-gray-200 space-y-2">
        <NuxtLink
          to="/login"
          class="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-1 rounded-md text-sm font-medium transition-colors btn-animate ripple hover-glow"
        >
          {{ $t('nav.logout') }}
        </NuxtLink>
        <!-- <button
          class="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors btn-animate ripple hover-glow"
        >
          {{ $t('nav.login') }}
        </button> -->
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';

const switchLocalePath = useSwitchLocalePath();
const $route = useRoute();

// Mobile menu state
const mobileMenuOpen = ref(false);

// Close mobile menu when clicking outside
const closeMobileMenu = () => {
  mobileMenuOpen.value = false;
};

// Close mobile menu on route change
watch(
  () => $route.path,
  () => {
    mobileMenuOpen.value = false;
  }
);

// Close mobile menu on escape key
onMounted(() => {
  const handleEscape = (e) => {
    if (e.key === 'Escape' && mobileMenuOpen.value) {
      mobileMenuOpen.value = false;
    }
  };

  document.addEventListener('keydown', handleEscape);

  onUnmounted(() => {
    document.removeEventListener('keydown', handleEscape);
  });
});
</script>
