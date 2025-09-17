<script setup>
import { SubscriptionsService } from '~/api';
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';

const { t, locale } = useI18n();

// API Key Management
const showApiKeyForm = ref(false);
const newApiKey = ref('');
const confirmApiKey = ref('');
const isChanging = ref(false);

// Sample API Key Data
const currentApiKey = ref(
  'sk-1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'
);
const lastUpdated = ref('2024-01-15 14:30:00');
const expiryDate = ref('2025-01-15');
const apiUsage = ref('1,247');
const apiLimit = ref('10,000');

// Computed Properties
const maskedApiKey = computed(() => {
  const key = currentApiKey.value;
  if (key.length <= 8) return key;
  return `${key.substring(0, 4)}...${key.substring(key.length - 4)}`;
});

const isFormValid = computed(() => {
  return newApiKey.value.length >= 8 && newApiKey.value === confirmApiKey.value;
});

// Methods
const copyApiKey = async () => {
  try {
    await navigator.clipboard.writeText(currentApiKey.value);
    // You could add a toast notification here
    console.log('API Key copied to clipboard');
  } catch (err) {
    console.error('Failed to copy API Key:', err);
  }
};

const toggleApiKeyVisibility = () => {
  const input = document.getElementById('newApiKey');
  if (input.type === 'password') {
    input.type = 'text';
  } else {
    input.type = 'password';
  }
};

const changeApiKey = async () => {
  if (!isFormValid.value) return;

  isChanging.value = true;

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Update the API key
    currentApiKey.value = newApiKey.value;
    lastUpdated.value = new Date().toLocaleString();

    // Reset form
    newApiKey.value = '';
    confirmApiKey.value = '';
    showApiKeyForm.value = false;

    // You could add a success toast notification here
    console.log('API Key updated successfully');
  } catch (error) {
    console.error('Failed to update API Key:', error);
    // You could add an error toast notification here
  } finally {
    isChanging.value = false;
  }
};

const getSubscriptions = async () => {
  try {
    const searchRequest = {
      pageNumber: 1,
      pageSize: 10,
      keyword: '',
      search: '',
    };
    const response = await SubscriptionsService.subscriptionsSearch(
      searchRequest
    );
    console.log(response);
  } catch (error) {
    console.error('Error fetching subscriptions:', error);
  }
};

getSubscriptions();
</script>

<template>
  <div
    class="min-h-screen bg-gray-50 pt-16"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
  >
    <!-- Main Interface Statistics -->
    <div class="bg-gray-50 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 animate-fade-in-up">
          <h2 class="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            {{ $t('mainStats.title') }}
          </h2>
          <p class="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
            {{ $t('mainStats.description') }}
          </p>
        </div>

        <!-- Financial Overview Cards -->
        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3 mb-12">
          <!-- Total Balance Card -->
          <div
            class="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl shadow-xl p-6 text-white card-hover animate-fade-in-up animate-stagger-1"
          >
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-medium opacity-90">
                {{ $t('mainStats.totalBalance') }}
              </h3>
              <div
                class="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="text-3xl font-bold mb-2">$24,562.50</div>
            <div class="flex items-center text-sm opacity-90">
              <svg
                class="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                ></path>
              </svg>
              +12.5% {{ $t('mainStats.fromLastMonth') }}
            </div>
          </div>

          <!-- Monthly Income Card -->
          <div
            class="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl shadow-xl p-6 text-white card-hover animate-fade-in-up animate-stagger-2"
          >
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-medium opacity-90">
                {{ $t('mainStats.monthlyIncome') }}
              </h3>
              <div
                class="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="text-3xl font-bold mb-2">$8,450.00</div>
            <div class="flex items-center text-sm opacity-90">
              <svg
                class="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                ></path>
              </svg>
              +8.2% {{ $t('mainStats.fromLastMonth') }}
            </div>
          </div>

          <!-- Monthly Expenses Card -->
          <div
            class="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl shadow-xl p-6 text-white card-hover animate-fade-in-up animate-stagger-3"
          >
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-medium opacity-90">
                {{ $t('mainStats.monthlyExpenses') }}
              </h3>
              <div
                class="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="text-3xl font-bold mb-2">$3,280.00</div>
            <div class="flex items-center text-sm opacity-90">
              <svg
                class="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"
                ></path>
              </svg>
              -2.1% {{ $t('mainStats.fromLastMonth') }}
            </div>
          </div>
        </div>

        <!-- Detailed Statistics Grid -->
        <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <!-- Recent Transactions -->
          <div
            class="bg-white rounded-2xl shadow-lg p-6 card-hover animate-fade-in-left animate-stagger-2"
          >
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-xl font-bold text-gray-900">
                {{ $t('mainStats.recentTransactions') }}
              </h3>
              <a
                href="#"
                class="text-purple-600 hover:text-purple-700 text-sm font-medium hover-glow"
              >
                {{ $t('mainStats.viewAll') }}
              </a>
            </div>
            <div class="space-y-4">
              <div
                class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover-lift transition-all"
              >
                <div class="flex items-center">
                  <div
                    class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3"
                  >
                    <svg
                      class="w-5 h-5 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <p class="text-sm font-medium text-gray-900">
                      {{ $t('mainStats.transferToJohn') }}
                    </p>
                    <p class="text-xs text-gray-500">
                      {{ $t('mainStats.today') }}
                    </p>
                  </div>
                </div>
                <span class="text-sm font-semibold text-red-600">-$150.00</span>
              </div>

              <div
                class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover-lift transition-all"
              >
                <div class="flex items-center">
                  <div
                    class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3"
                  >
                    <svg
                      class="w-5 h-5 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <p class="text-sm font-medium text-gray-900">
                      {{ $t('mainStats.salaryDeposit') }}
                    </p>
                    <p class="text-xs text-gray-500">
                      {{ $t('mainStats.yesterday') }}
                    </p>
                  </div>
                </div>
                <span class="text-sm font-semibold text-green-600"
                  >+$2,500.00</span
                >
              </div>

              <div
                class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover-lift transition-all"
              >
                <div class="flex items-center">
                  <div
                    class="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3"
                  >
                    <svg
                      class="w-5 h-5 text-purple-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <p class="text-sm font-medium text-gray-900">
                      {{ $t('mainStats.billPayment') }}
                    </p>
                    <p class="text-xs text-gray-500">
                      {{ $t('mainStats.2DaysAgo') }}
                    </p>
                  </div>
                </div>
                <span class="text-sm font-semibold text-red-600">-$89.99</span>
              </div>
            </div>
          </div>

          <!-- Savings Progress -->
          <div
            class="bg-white rounded-2xl shadow-lg p-6 card-hover animate-fade-in-right animate-stagger-2"
          >
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-xl font-bold text-gray-900">
                {{ $t('mainStats.savingsGoal') }}
              </h3>
              <span class="text-sm text-gray-500">$15,000</span>
            </div>

            <!-- Progress Bar -->
            <div class="mb-4">
              <div class="flex justify-between text-sm text-gray-600 mb-2">
                <span>{{ $t('mainStats.currentSavings') }}</span>
                <span>$12,450 / $15,000</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  class="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full progress-animate"
                  style="width: 83%"
                ></div>
              </div>
              <p class="text-sm text-gray-500 mt-2">
                {{ $t('mainStats.83PercentComplete') }}
              </p>
            </div>

            <!-- Monthly Savings -->
            <div class="space-y-3">
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">{{
                  $t('mainStats.thisMonth')
                }}</span>
                <span class="text-sm font-semibold text-green-600">+$450</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">{{
                  $t('mainStats.lastMonth')
                }}</span>
                <span class="text-sm font-semibold text-green-600">+$380</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">{{
                  $t('mainStats.average')
                }}</span>
                <span class="text-sm font-semibold text-blue-600">$415</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Transactions Statistics Section -->
    <div class="bg-white py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 animate-fade-in-up">
          <h2 class="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            {{ $t('transactions.title') }}
          </h2>
          <p class="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
            {{ $t('transactions.description') }}
          </p>
        </div>

        <!-- Transaction Summary Cards -->
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <!-- Total Transactions -->
          <div
            class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white card-hover animate-fade-in-up animate-stagger-1"
          >
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm opacity-90">
                  {{ $t('transactions.totalTransactions') }}
                </p>
                <p class="text-2xl font-bold">1,247</p>
              </div>
              <div
                class="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
              <svg
                class="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                ></path>
              </svg>
              +15.3% {{ $t('transactions.fromLastMonth') }}
            </div>
          </div>

          <!-- Successful Payments -->
          <div
            class="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white card-hover animate-fade-in-up animate-stagger-2"
          >
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm opacity-90">
                  {{ $t('transactions.successfulPayments') }}
                </p>
                <p class="text-2xl font-bold">1,189</p>
              </div>
              <div
                class="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
              <svg
                class="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                ></path>
              </svg>
              95.3% {{ $t('transactions.successRate') }}
            </div>
          </div>

          <!-- Failed Transactions -->
          <div
            class="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white card-hover animate-fade-in-up animate-stagger-3"
          >
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm opacity-90">
                  {{ $t('transactions.failedTransactions') }}
                </p>
                <p class="text-2xl font-bold">58</p>
              </div>
              <div
                class="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
              <svg
                class="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"
                ></path>
              </svg>
              4.7% {{ $t('transactions.failureRate') }}
            </div>
          </div>

          <!-- Total Amount -->
          <div
            class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white card-hover animate-fade-in-up animate-stagger-4"
          >
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm opacity-90">
                  {{ $t('transactions.totalAmount') }}
                </p>
                <p class="text-2xl font-bold">$89,450</p>
              </div>
              <div
                class="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
              <svg
                class="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                ></path>
              </svg>
              +22.1% {{ $t('transactions.fromLastMonth') }}
            </div>
          </div>
        </div>

        <!-- Recent Payment Transactions Table -->
        <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div class="px-6 py-4 border-b border-gray-200">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold text-gray-900">
                {{ $t('transactions.recentPayments') }}
              </h3>
              <div class="flex gap-2">
                <button
                  class="px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200"
                >
                  {{ $t('transactions.filter') }}
                </button>
                <button
                  class="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                >
                  {{ $t('transactions.export') }}
                </button>
              </div>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {{ $t('transactions.transactionId') }}
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {{ $t('transactions.recipient') }}
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {{ $t('transactions.amount') }}
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {{ $t('transactions.status') }}
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {{ $t('transactions.date') }}
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {{ $t('transactions.type') }}
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr class="hover:bg-gray-50">
                  <td
                    class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
                  >
                    #TX-2024-001
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div
                        class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3"
                      >
                        <span class="text-sm font-medium text-blue-600"
                          >JD</span
                        >
                      </div>
                      <div>
                        <div class="text-sm font-medium text-gray-900">
                          {{ $t('transactions.johnDoe') }}
                        </div>
                        <div class="text-sm text-gray-500">
                          john@example.com
                        </div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    $150.00
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span
                      class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800"
                    >
                      {{ $t('transactions.completed') }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ $t('transactions.today') }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span
                      class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      <svg
                        class="w-3 h-3 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                        ></path>
                      </svg>
                      {{ $t('transactions.transfer') }}
                    </span>
                  </td>
                </tr>

                <tr class="hover:bg-gray-50">
                  <td
                    class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
                  >
                    #TX-2024-002
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div
                        class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3"
                      >
                        <span class="text-sm font-medium text-green-600"
                          >ES</span
                        >
                      </div>
                      <div>
                        <div class="text-sm font-medium text-gray-900">
                          {{ $t('transactions.electricityService') }}
                        </div>
                        <div class="text-sm text-gray-500">
                          utility@electric.com
                        </div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    $89.99
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span
                      class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800"
                    >
                      {{ $t('transactions.completed') }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ $t('transactions.yesterday') }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span
                      class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
                    >
                      <svg
                        class="w-3 h-3 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        ></path>
                      </svg>
                      {{ $t('transactions.billPayment') }}
                    </span>
                  </td>
                </tr>

                <tr class="hover:bg-gray-50">
                  <td
                    class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
                  >
                    #TX-2024-003
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div
                        class="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-3"
                      >
                        <span class="text-sm font-medium text-yellow-600"
                          >SM</span
                        >
                      </div>
                      <div>
                        <div class="text-sm font-medium text-gray-900">
                          {{ $t('transactions.sarahMiller') }}
                        </div>
                        <div class="text-sm text-gray-500">
                          sarah@example.com
                        </div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    $75.50
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span
                      class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800"
                    >
                      {{ $t('transactions.pending') }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ $t('transactions.2DaysAgo') }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span
                      class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      <svg
                        class="w-3 h-3 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                        ></path>
                      </svg>
                      {{ $t('transactions.transfer') }}
                    </span>
                  </td>
                </tr>

                <tr class="hover:bg-gray-50">
                  <td
                    class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
                  >
                    #TX-2024-004
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div
                        class="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3"
                      >
                        <span class="text-sm font-medium text-red-600">IS</span>
                      </div>
                      <div>
                        <div class="text-sm font-medium text-gray-900">
                          {{ $t('transactions.internetService') }}
                        </div>
                        <div class="text-sm text-gray-500">
                          billing@internet.com
                        </div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    $45.00
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span
                      class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800"
                    >
                      {{ $t('transactions.failed') }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ $t('transactions.3DaysAgo') }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span
                      class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
                    >
                      <svg
                        class="w-3 h-3 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        ></path>
                      </svg>
                      {{ $t('transactions.billPayment') }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="px-6 py-4 border-t border-gray-200">
            <div class="flex items-center justify-between">
              <div class="text-sm text-gray-500">
                {{ $t('transactions.showing') }} 1-4
                {{ $t('transactions.of') }} 1,247
                {{ $t('transactions.transactions') }}
              </div>
              <div class="flex space-x-2">
                <button
                  class="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                >
                  {{ $t('transactions.previous') }}
                </button>
                <button
                  class="px-3 py-1 text-sm bg-purple-600 text-white rounded-md hover:bg-purple-700"
                >
                  1
                </button>
                <button
                  class="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                >
                  2
                </button>
                <button
                  class="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                >
                  3
                </button>
                <button
                  class="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                >
                  {{ $t('transactions.next') }}
                </button>
              </div>
            </div>
          </div>

          <!-- View More Button -->
          <div class="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <div class="flex justify-center">
              <NuxtLink
                to="/transactions"
                class="inline-flex items-center px-6 py-3 text-sm font-medium text-purple-700 bg-purple-100 rounded-lg hover:bg-purple-200 transition-colors duration-200"
              >
                {{ $t('transactions.viewMore') }}
                <svg
                  class="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 5l7 7-7 7"
                  ></path>
                </svg>
              </NuxtLink>
            </div>
          </div>
        </div>

        <!-- API Key Management Section -->
        <div
          class="bg-white rounded-2xl shadow-lg overflow-hidden mt-8 card-hover animate-fade-in-up animate-stagger-3"
        >
          <div class="px-6 py-4 border-b border-gray-200">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold text-gray-900">
                {{ $t('apiKey.title') }}
              </h3>
              <div class="flex space-x-2">
                <button
                  @click="showApiKeyForm = !showApiKeyForm"
                  class="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors btn-animate ripple"
                >
                  {{
                    showApiKeyForm ? $t('apiKey.cancel') : $t('apiKey.change')
                  }}
                </button>
              </div>
            </div>
          </div>

          <div class="p-6">
            <!-- Current API Key Display -->
            <div v-if="!showApiKeyForm" class="space-y-4">
              <div
                class="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <p class="text-sm font-medium text-gray-700">
                    {{ $t('apiKey.currentKey') }}
                  </p>
                  <p class="text-xs text-gray-500 mt-1">
                    {{ $t('apiKey.lastUpdated') }}: {{ lastUpdated }}
                  </p>
                </div>
                <div class="flex items-center space-x-2">
                  <span
                    class="text-sm font-mono text-gray-600 bg-white px-3 py-1 rounded border"
                  >
                    {{ maskedApiKey }}
                  </span>
                  <button
                    @click="copyApiKey"
                    class="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                    :title="$t('apiKey.copy')"
                  >
                    <svg
                      class="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      ></path>
                    </svg>
                  </button>
                </div>
              </div>

              <!-- API Key Status -->
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div class="flex items-center">
                    <div
                      class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3"
                    >
                      <svg
                        class="w-4 h-4 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                    </div>
                    <div>
                      <p class="text-sm font-medium text-green-800">
                        {{ $t('apiKey.status') }}
                      </p>
                      <p class="text-xs text-green-600">
                        {{ $t('apiKey.active') }}
                      </p>
                    </div>
                  </div>
                </div>

                <div class="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div class="flex items-center">
                    <div
                      class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3"
                    >
                      <svg
                        class="w-4 h-4 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                    </div>
                    <div>
                      <p class="text-sm font-medium text-blue-800">
                        {{ $t('apiKey.expires') }}
                      </p>
                      <p class="text-xs text-blue-600">{{ expiryDate }}</p>
                    </div>
                  </div>
                </div>

                <div
                  class="p-4 bg-purple-50 rounded-lg border border-purple-200"
                >
                  <div class="flex items-center">
                    <div
                      class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3"
                    >
                      <svg
                        class="w-4 h-4 text-purple-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        ></path>
                      </svg>
                    </div>
                    <div>
                      <p class="text-sm font-medium text-purple-800">
                        {{ $t('apiKey.usage') }}
                      </p>
                      <p class="text-xs text-purple-600">
                        {{ apiUsage }} / {{ apiLimit }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- API Key Change Form -->
            <div v-if="showApiKeyForm" class="space-y-6">
              <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div class="flex">
                  <div class="flex-shrink-0">
                    <svg
                      class="w-5 h-5 text-yellow-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"
                      ></path>
                    </svg>
                  </div>
                  <div class="ml-3">
                    <h3 class="text-sm font-medium text-yellow-800">
                      {{ $t('apiKey.warning') }}
                    </h3>
                    <div class="mt-2 text-sm text-yellow-700">
                      <p>{{ $t('apiKey.warningText') }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <form @submit.prevent="changeApiKey" class="space-y-4">
                <div>
                  <label
                    for="newApiKey"
                    class="block text-sm font-medium text-gray-700 mb-2"
                  >
                    {{ $t('apiKey.newKey') }}
                  </label>
                  <div class="relative">
                    <input
                      id="newApiKey"
                      v-model="newApiKey"
                      type="password"
                      :placeholder="$t('apiKey.enterNewKey')"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                    <button
                      type="button"
                      @click="toggleApiKeyVisibility"
                      class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                    >
                      <svg
                        v-if="!showApiKey"
                        class="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        ></path>
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        ></path>
                      </svg>
                      <svg
                        v-else
                        class="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    for="confirmApiKey"
                    class="block text-sm font-medium text-gray-700 mb-2"
                  >
                    {{ $t('apiKey.confirmKey') }}
                  </label>
                  <input
                    id="confirmApiKey"
                    v-model="confirmApiKey"
                    type="password"
                    :placeholder="$t('apiKey.confirmNewKey')"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>

                <div class="flex items-center space-x-4">
                  <button
                    type="submit"
                    :disabled="!isFormValid || isChanging"
                    class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <span v-if="isChanging" class="flex items-center">
                      <svg
                        class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          class="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          stroke-width="4"
                        ></circle>
                        <path
                          class="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      {{ $t('apiKey.changing') }}
                    </span>
                    <span v-else>{{ $t('apiKey.update') }}</span>
                  </button>
                  <button
                    type="button"
                    @click="showApiKeyForm = false"
                    class="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
                  >
                    {{ $t('apiKey.cancel') }}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
