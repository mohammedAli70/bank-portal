<template>
  <!-- Right Side - Language Switcher and Auth -->
  <div class="hidden md:flex items-center space-x-4">
    <!-- Language Switcher -->
    <div class="flex items-center space-x-2 mx-2">
      <button
        v-if="$i18n.locale === 'en'"
        @click="handleLocaleChange('ar')"
        class="text-gray-700 hover:text-purple-600 transition-colors btn-animate ripple rounded-full"
      >
        <img
          src="public/flags/sa.svg"
          alt="SA Flag"
          class="w-6 h-6 rounded-full"
        />
      </button>

      <button
        v-else
        @click="handleLocaleChange('en')"
        class="text-gray-700 hover:text-purple-600 transition-colors btn-animate rounded-full"
      >
        <img
          src="public/flags/us.svg"
          alt="US Flag"
          class="w-6 h-6 rounded-full"
        />
      </button>

      <!-- <NuxtLink
              v-if="$i18n.locale === 'ar'" 
              :to="switchLocalePath('en')"
              class="px-3 py-2 text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors rounded-md"
              :class="{ 'text-purple-600 bg-purple-50': $i18n.locale === 'en' }"
            >
              <img src="/flags/us.svg" alt="US Flag" class="w-6 h-6" />
            </NuxtLink>
            <NuxtLink
              v-else
              :to="switchLocalePath('ar')"
              class="px-3 py-2 text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors rounded-md"
              :class="{ 'text-purple-600 bg-purple-50': $i18n.locale === 'ar' }"
            >
              <img src="/flags/sa.svg" alt="US Flag" class="w-6 h-6" />
            </NuxtLink> -->
    </div>

    <!-- Auth Buttons - Only show if showAuth is true -->
    <div v-if="showAuth" class="flex items-center space-x-3">
      <NuxtLink
        to="/login"
        class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors btn-animate ripple hover-glow"
      >
        {{ $t('nav.logout') }}
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
// Props
const props = defineProps({
  showAuth: {
    type: Boolean,
    default: true,
  },
});

const { locale, setLocale } = useI18n();
const router = useRouter();
const switchLocalePath = useSwitchLocalePath();

const handleLocaleChange = (newLocale) => {
  setLocale(newLocale);
  router.push(switchLocalePath(newLocale));
};
</script>

<style lang="scss" scoped></style>
