<template>
  <div
    class="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 pt-20 sm:px-6 lg:px-8"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
  >
    <div class="max-w-6xl mx-auto space-y-8">
      <!-- Header -->
      <div class="text-center animate-fade-in-up">
        <h1 class="text-4xl font-extrabold text-gray-900 mb-4">
          {{ $t('profile.title') }}
        </h1>
        <p class="text-lg text-gray-600">
          {{ $t('profile.subtitle') }}
        </p>
      </div>

      <!-- Profile Content -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Left Sidebar - Profile Summary -->
        <div class="lg:col-span-1">
          <div
            class="bg-white rounded-2xl shadow-xl p-6 animate-fade-in-up animate-stagger-1"
          >
            <!-- Profile Picture -->
            <div class="text-center mb-6">
              <div class="relative inline-block">
                <div
                  class="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <svg
                    class="w-12 h-12 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
              </div>
              <h3 class="text-xl font-semibold text-gray-900">
                {{ userProfile.name }}
              </h3>
              <p class="text-gray-600">{{ userProfile.email }}</p>
            </div>

            <!-- Quick Stats -->
            <div class="space-y-4">
              <div
                class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <span class="text-sm text-gray-600">{{
                  $t('profile.memberSince')
                }}</span>
                <span class="text-sm font-medium text-gray-900">{{
                  userProfile.memberSince
                }}</span>
              </div>
              <div
                class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <span class="text-sm text-gray-600">{{
                  $t('profile.lastLogin')
                }}</span>
                <span class="text-sm font-medium text-gray-900">{{
                  userProfile.lastLogin
                }}</span>
              </div>
              <div
                class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <span class="text-sm text-gray-600">{{
                  $t('profile.status')
                }}</span>
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
                >
                  {{ $t('profile.active') }}
                </span>
              </div>
            </div>

            <!-- Quick Actions -->
            <div class="mt-6 space-y-2">
              <button
                @click="activeTab = 'password'"
                class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                :class="{
                  'text-purple-600 bg-purple-50': activeTab === 'password',
                }"
              >
                {{ $t('profile.changePassword') }}
              </button>
              <button
                @click="activeTab = 'settings'"
                class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                :class="{
                  'text-purple-600 bg-purple-50': activeTab === 'settings',
                }"
              >
                {{ $t('profile.accountSettings') }}
              </button>
            </div>
          </div>
        </div>

        <!-- Right Side - Main Content -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Profile Information Tab -->
          <div
            v-if="activeTab === 'profile'"
            class="bg-white rounded-2xl shadow-xl p-6 animate-fade-in-up animate-stagger-2"
          >
            <h2 class="text-2xl font-bold text-gray-900 mb-6">
              {{ $t('profile.personalInfo') }}
            </h2>

            <form @submit.prevent="updateProfile" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    for="firstName"
                    class="block text-sm font-medium text-gray-700 mb-2"
                  >
                    {{ $t('profile.firstName') }}
                  </label>
                  <input
                    id="firstName"
                    v-model="profileForm.firstName"
                    type="text"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                  />
                </div>
                <div>
                  <label
                    for="lastName"
                    class="block text-sm font-medium text-gray-700 mb-2"
                  >
                    {{ $t('profile.lastName') }}
                  </label>
                  <input
                    id="lastName"
                    v-model="profileForm.lastName"
                    type="text"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  for="email"
                  class="block text-sm font-medium text-gray-700 mb-2"
                >
                  {{ $t('profile.email') }}
                </label>
                <input
                  id="email"
                  v-model="profileForm.email"
                  type="email"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label
                  for="phone"
                  class="block text-sm font-medium text-gray-700 mb-2"
                >
                  {{ $t('profile.phone') }}
                </label>
                <input
                  id="phone"
                  v-model="profileForm.phone"
                  type="tel"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label
                  for="country"
                  class="block text-sm font-medium text-gray-700 mb-2"
                >
                  {{ $t('profile.country') }}
                </label>
                <select
                  id="country"
                  v-model="profileForm.country"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                >
                  <option value="">{{ $t('profile.selectCountry') }}</option>
                  <option value="SA">{{ $t('profile.saudiArabia') }}</option>
                  <option value="US">{{ $t('profile.unitedStates') }}</option>
                  <option value="UK">{{ $t('profile.unitedKingdom') }}</option>
                  <option value="CA">{{ $t('profile.canada') }}</option>
                </select>
              </div>

              <div class="flex justify-end">
                <button
                  type="submit"
                  :disabled="isUpdatingProfile"
                  class="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors btn-animate ripple disabled:opacity-50"
                >
                  <span v-if="isUpdatingProfile">{{
                    $t('profile.updating')
                  }}</span>
                  <span v-else>{{ $t('profile.updateProfile') }}</span>
                </button>
              </div>
            </form>
          </div>

          <!-- Change Password Tab -->
          <div
            v-if="activeTab === 'password'"
            class="bg-white rounded-2xl shadow-xl p-6 animate-fade-in-up animate-stagger-2"
          >
            <h2 class="text-2xl font-bold text-gray-900 mb-6">
              {{ $t('profile.changePassword') }}
            </h2>

            <form @submit.prevent="changePassword" class="space-y-6">
              <div>
                <label
                  for="currentPassword"
                  class="block text-sm font-medium text-gray-700 mb-2"
                >
                  {{ $t('profile.currentPassword') }}
                </label>
                <div class="relative">
                  <input
                    id="currentPassword"
                    v-model="passwordForm.currentPassword"
                    :type="showCurrentPassword ? 'text' : 'password'"
                    class="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                    :class="{
                      'border-red-500 focus:ring-red-500 focus:border-red-500':
                        passwordErrors.currentPassword,
                    }"
                  />
                  <button
                    type="button"
                    @click="showCurrentPassword = !showCurrentPassword"
                    class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg
                      v-if="showCurrentPassword"
                      class="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                      />
                    </svg>
                    <svg
                      v-else
                      class="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </button>
                </div>
                <p
                  v-if="passwordErrors.currentPassword"
                  class="mt-1 text-sm text-red-600"
                >
                  {{ passwordErrors.currentPassword }}
                </p>
              </div>

              <div>
                <label
                  for="newPassword"
                  class="block text-sm font-medium text-gray-700 mb-2"
                >
                  {{ $t('profile.newPassword') }}
                </label>
                <div class="relative">
                  <input
                    id="newPassword"
                    v-model="passwordForm.newPassword"
                    :type="showNewPassword ? 'text' : 'password'"
                    class="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                    :class="{
                      'border-red-500 focus:ring-red-500 focus:border-red-500':
                        passwordErrors.newPassword,
                    }"
                  />
                  <button
                    type="button"
                    @click="showNewPassword = !showNewPassword"
                    class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg
                      v-if="showNewPassword"
                      class="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                      />
                    </svg>
                    <svg
                      v-else
                      class="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </button>
                </div>
                <p
                  v-if="passwordErrors.newPassword"
                  class="mt-1 text-sm text-red-600"
                >
                  {{ passwordErrors.newPassword }}
                </p>
              </div>

              <div>
                <label
                  for="confirmPassword"
                  class="block text-sm font-medium text-gray-700 mb-2"
                >
                  {{ $t('profile.confirmPassword') }}
                </label>
                <div class="relative">
                  <input
                    id="confirmPassword"
                    v-model="passwordForm.confirmPassword"
                    :type="showConfirmPassword ? 'text' : 'password'"
                    class="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                    :class="{
                      'border-red-500 focus:ring-red-500 focus:border-red-500':
                        passwordErrors.confirmPassword,
                    }"
                  />
                  <button
                    type="button"
                    @click="showConfirmPassword = !showConfirmPassword"
                    class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg
                      v-if="showConfirmPassword"
                      class="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                      />
                    </svg>
                    <svg
                      v-else
                      class="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </button>
                </div>
                <p
                  v-if="passwordErrors.confirmPassword"
                  class="mt-1 text-sm text-red-600"
                >
                  {{ passwordErrors.confirmPassword }}
                </p>
              </div>

              <!-- Password Requirements -->
              <div class="bg-gray-50 rounded-lg p-4">
                <h4 class="text-sm font-medium text-gray-700 mb-3">
                  {{ $t('profile.passwordRequirements') }}
                </h4>
                <ul class="text-sm text-gray-600 space-y-1">
                  <li
                    class="flex items-center"
                    :class="{
                      'text-green-600': passwordForm.newPassword.length >= 8,
                    }"
                  >
                    <svg
                      v-if="passwordForm.newPassword.length >= 8"
                      class="w-4 h-4 mr-2 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    <svg
                      v-else
                      class="w-4 h-4 mr-2 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    {{ $t('profile.minLength8') }}
                  </li>
                  <li
                    class="flex items-center"
                    :class="{
                      'text-green-600': /[A-Z]/.test(passwordForm.newPassword),
                    }"
                  >
                    <svg
                      v-if="/[A-Z]/.test(passwordForm.newPassword)"
                      class="w-4 h-4 mr-2 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    <svg
                      v-else
                      class="w-4 h-4 mr-2 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    {{ $t('profile.uppercaseLetter') }}
                  </li>
                  <li
                    class="flex items-center"
                    :class="{
                      'text-green-600': /[0-9]/.test(passwordForm.newPassword),
                    }"
                  >
                    <svg
                      v-if="/[0-9]/.test(passwordForm.newPassword)"
                      class="w-4 h-4 mr-2 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    <svg
                      v-else
                      class="w-4 h-4 mr-2 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    {{ $t('profile.number') }}
                  </li>
                </ul>
              </div>

              <div class="flex justify-end">
                <button
                  type="submit"
                  :disabled="isChangingPassword"
                  class="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors btn-animate ripple disabled:opacity-50"
                >
                  <span v-if="isChangingPassword">{{
                    $t('profile.changingPassword')
                  }}</span>
                  <span v-else>{{ $t('profile.changePassword') }}</span>
                </button>
              </div>
            </form>
          </div>

          <!-- Account Settings Tab -->
          <div
            v-if="activeTab === 'settings'"
            class="bg-white rounded-2xl shadow-xl p-6 animate-fade-in-up animate-stagger-2"
          >
            <h2 class="text-2xl font-bold text-gray-900 mb-6">
              {{ $t('profile.accountSettings') }}
            </h2>

            <div class="space-y-6">
              <!-- Language Preference -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  {{ $t('profile.language') }}
                </label>
                <select
                  v-model="settings.language"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                >
                  <option value="en">{{ $t('profile.english') }}</option>
                  <option value="ar">{{ $t('profile.arabic') }}</option>
                </select>
              </div>

              <!-- Email Notifications -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-3">
                  {{ $t('profile.emailNotifications') }}
                </label>
                <div class="space-y-3">
                  <label class="flex items-center">
                    <input
                      v-model="settings.emailNotifications"
                      type="checkbox"
                      class="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                    />
                    <span class="mr-3 text-sm text-gray-700">{{
                      $t('profile.receiveEmails')
                    }}</span>
                  </label>
                  <label class="flex items-center">
                    <input
                      v-model="settings.securityAlerts"
                      type="checkbox"
                      class="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                    />
                    <span class="mr-3 text-sm text-gray-700">{{
                      $t('profile.securityAlerts')
                    }}</span>
                  </label>
                </div>
              </div>

              <!-- Two-Factor Authentication -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-3">
                  {{ $t('profile.twoFactorAuth') }}
                </label>
                <div
                  class="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p class="text-sm font-medium text-gray-900">
                      {{ $t('profile.twoFactorStatus') }}
                    </p>
                    <p class="text-sm text-gray-600">
                      {{ $t('profile.twoFactorDescription') }}
                    </p>
                  </div>
                  <button
                    class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    {{ $t('profile.enable') }}
                  </button>
                </div>
              </div>

              <div class="flex justify-end">
                <button
                  @click="saveSettings"
                  :disabled="isSavingSettings"
                  class="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors btn-animate ripple disabled:opacity-50"
                >
                  <span v-if="isSavingSettings">{{
                    $t('profile.saving')
                  }}</span>
                  <span v-else>{{ $t('profile.saveSettings') }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

// Active tab
const activeTab = ref('profile');

// User profile data
const userProfile = reactive({
  name: 'John Doe',
  email: 'john.doe@example.com',
  memberSince: 'January 2024',
  lastLogin: '2 hours ago',
  status: 'active',
});

// Profile form
const profileForm = reactive({
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phone: '+966 50 123 4567',
  country: 'SA',
});

// Password form
const passwordForm = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
});

// Password visibility
const showCurrentPassword = ref(false);
const showNewPassword = ref(false);
const showConfirmPassword = ref(false);

// Settings
const settings = reactive({
  language: 'en',
  emailNotifications: true,
  securityAlerts: true,
});

// Form states
const isUpdatingProfile = ref(false);
const isChangingPassword = ref(false);
const isSavingSettings = ref(false);

// Errors
const passwordErrors = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
});

// Methods
const validatePasswordForm = () => {
  passwordErrors.currentPassword = '';
  passwordErrors.newPassword = '';
  passwordErrors.confirmPassword = '';

  if (!passwordForm.currentPassword) {
    passwordErrors.currentPassword = t('profile.currentPasswordRequired');
  }

  if (!passwordForm.newPassword) {
    passwordErrors.newPassword = t('profile.newPasswordRequired');
  } else if (passwordForm.newPassword.length < 8) {
    passwordErrors.newPassword = t('profile.passwordMinLength');
  } else if (!/[A-Z]/.test(passwordForm.newPassword)) {
    passwordErrors.newPassword = t('profile.passwordUppercaseRequired');
  } else if (!/[0-9]/.test(passwordForm.newPassword)) {
    passwordErrors.newPassword = t('profile.passwordNumberRequired');
  }

  if (!passwordForm.confirmPassword) {
    passwordErrors.confirmPassword = t('profile.confirmPasswordRequired');
  } else if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    passwordErrors.confirmPassword = t('profile.passwordsDoNotMatch');
  }

  return (
    !passwordErrors.currentPassword &&
    !passwordErrors.newPassword &&
    !passwordErrors.confirmPassword
  );
};

const updateProfile = async () => {
  isUpdatingProfile.value = true;

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log('Profile updated successfully');
    // Show success message
  } catch (error) {
    console.error('Failed to update profile:', error);
    // Show error message
  } finally {
    isUpdatingProfile.value = false;
  }
};

const changePassword = async () => {
  if (!validatePasswordForm()) return;

  isChangingPassword.value = true;

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log('Password changed successfully');

    // Reset form
    passwordForm.currentPassword = '';
    passwordForm.newPassword = '';
    passwordForm.confirmPassword = '';

    // Show success message
  } catch (error) {
    console.error('Failed to change password:', error);
    // Show error message
  } finally {
    isChangingPassword.value = false;
  }
};

const saveSettings = async () => {
  isSavingSettings.value = true;

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Settings saved successfully');
    // Show success message
  } catch (error) {
    console.error('Failed to save settings:', error);
    // Show error message
  } finally {
    isSavingSettings.value = false;
  }
};

// Initialize form data
onMounted(() => {
  // Load user data from API
  // Set initial values
});
</script>
