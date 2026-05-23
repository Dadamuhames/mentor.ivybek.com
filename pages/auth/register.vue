<script setup>
import { message } from "ant-design-vue";

definePageMeta({
  layout: "auth",
});

const { register } = useAuth();
const { fetchCountries, fetchUniversities, fetchFaculties } = useCommon();

const username = ref("");
const email = ref("");
const fullName = ref("");
const password = ref("");
const confirmPassword = ref("");
const gender = ref("MALE");
const dateOfBirth = ref(null);
const countryId = ref(null);
const meetingHourPrice = ref(null);
const universityId = ref(null);
const majorId = ref(null);
const agree = ref(false);
const loading = ref(false);
const countries = ref([]);
const universities = ref([]);
const faculties = ref([]);
const countriesLoading = ref(false);
const universitiesLoading = ref(false);
const facultiesLoading = ref(false);
let countrySearchTimer;
let universitySearchTimer;
let facultySearchTimer;

const { data: choiceLists } = await useAsyncData(
  "register-choice-lists",
  async () => {
    const [countries, universities, faculties] = await Promise.all([
      fetchCountries(),
      fetchUniversities(),
      fetchFaculties(),
    ]);

    return { countries, universities, faculties };
  },
  {
    default: () => ({
      countries: [],
      universities: [],
      faculties: [],
    }),
  }
);

countries.value = choiceLists.value.countries;
universities.value = choiceLists.value.universities;
faculties.value = choiceLists.value.faculties;

const { t } = useTranslations();

const handleCountrySearch = (search) => {
  clearTimeout(countrySearchTimer);
  countrySearchTimer = setTimeout(async () => {
    countriesLoading.value = true;

    try {
      countries.value = await fetchCountries(search);
    } finally {
      countriesLoading.value = false;
    }
  }, 250);
};

const handleUniversitySearch = (search) => {
  clearTimeout(universitySearchTimer);
  universitySearchTimer = setTimeout(async () => {
    universitiesLoading.value = true;

    try {
      universities.value = await fetchUniversities(search);
    } finally {
      universitiesLoading.value = false;
    }
  }, 250);
};

const handleFacultySearch = (search) => {
  clearTimeout(facultySearchTimer);
  facultySearchTimer = setTimeout(async () => {
    facultiesLoading.value = true;

    try {
      faculties.value = await fetchFaculties(search);
    } finally {
      facultiesLoading.value = false;
    }
  }, 250);
};

onBeforeUnmount(() => {
  clearTimeout(countrySearchTimer);
  clearTimeout(universitySearchTimer);
  clearTimeout(facultySearchTimer);
});

const handleRegister = async () => {
  if (
    !username.value ||
    !email.value ||
    !fullName.value ||
    !password.value ||
    !confirmPassword.value ||
    !dateOfBirth.value
  ) {
    message.error("Please fill in all fields");
    return;
  }

  if (password.value !== confirmPassword.value) {
    message.error("Passwords do not match");
    return;
  }

  if (password.value.length < 6) {
    message.error("Password must be at least 6 characters long");
    return;
  }

  if (!agree.value) {
    message.error("Please accept the terms of use");
    return;
  }

  loading.value = true;

  const result = await register({
    username: username.value,
    password: password.value,
    passwordConfirm: confirmPassword.value,
    fullName: fullName.value,
    gender: gender.value,
    dateOfBirth: dateOfBirth.value.format("YYYY-MM-DD"),
    email: email.value,
    countryId: countryId.value,
    meetingHourPrice: meetingHourPrice.value,
    universityId: universityId.value,
    majorId: majorId.value,
  });

  loading.value = false;

  if (result.success) {
    message.success("Registration successful!");
    navigateTo("/");
  } else {
    message.error(result.error);
  }
};
</script>

<template>
  <div>
    <div class="login__header">
      <h4 class="login__title">{{ t("auth.register.title") }}</h4>
      <p class="login__sub">{{ t("auth.register.subtitle") }}</p>
    </div>
    <form class="login__form" @submit.prevent="handleRegister">
      <div class="login__items">
        <a-input
          v-model:value="username"
          :placeholder="t('auth.register.usernamePlaceholder')"
          class="login__input"
          :disabled="loading"
        />
        <a-input
          v-model:value="fullName"
          :placeholder="t('auth.register.fullNamePlaceholder')"
          class="login__input"
          :disabled="loading"
        />
        <a-input
          v-model:value="email"
          type="email"
          :placeholder="t('auth.register.emailPlaceholder')"
          class="login__input"
          :disabled="loading"
        />
        <a-select
          v-model:value="gender"
          :placeholder="t('auth.register.genderPlaceholder')"
          class="login__input"
          :disabled="loading"
        >
          <a-select-option value="MALE">{{ t("gender.male") }}</a-select-option>
          <a-select-option value="FEMALE">{{
            t("gender.female")
          }}</a-select-option>
        </a-select>

        <a-select
          v-model:value="countryId"
          show-search
          :placeholder="t('auth.register.selectCountry')"
          class="login__input"
          :disabled="loading"
          :filter-option="false"
          :loading="countriesLoading"
          @search="handleCountrySearch"
          @dropdown-visible-change="
            (open) => {
              if (open && countries.length === 0) handleCountrySearch('');
            }
          "
        >
          <a-select-option
            v-for="country in countries"
            :key="country.id"
            :value="country.id"
            :label="country.name"
          >
            {{ country.name }}
          </a-select-option>
        </a-select>

        <a-date-picker
          v-model:value="dateOfBirth"
          :placeholder="t('auth.register.dateOfBirthPlaceholder')"
          class="login__input"
          :disabled="loading"
          format="DD/MM/YYYY"
          style="width: 100%"
        />

        <a-input-number
          v-model:value="meetingHourPrice"
          :placeholder="t('auth.register.meetingHourPricePlaceholder')"
          class="login__input"
          :disabled="loading"
          :min="0"
          style="width: 100%"
        />

        <a-select
          v-model:value="universityId"
          show-search
          :placeholder="t('auth.register.selectUniversity')"
          class="login__input"
          :disabled="loading"
          :filter-option="false"
          :loading="universitiesLoading"
          @search="handleUniversitySearch"
          @dropdown-visible-change="
            (open) => {
              if (open && universities.length === 0)
                handleUniversitySearch('');
            }
          "
          allow-clear
        >
          <a-select-option
            v-for="university in universities"
            :key="university.id"
            :value="university.id"
            :label="university.name"
          >
            {{ university.name }}
          </a-select-option>
        </a-select>

        <a-select
          v-model:value="majorId"
          show-search
          :placeholder="t('auth.register.selectFaculty')"
          class="login__input"
          :disabled="loading"
          :filter-option="false"
          :loading="facultiesLoading"
          @search="handleFacultySearch"
          @dropdown-visible-change="
            (open) => {
              if (open && faculties.length === 0) handleFacultySearch('');
            }
          "
          allow-clear
        >
          <a-select-option
            v-for="faculty in faculties"
            :key="faculty.id"
            :value="faculty.id"
            :label="faculty.name"
          >
            {{ faculty.name }}
          </a-select-option>
        </a-select>

        <a-input-password
          v-model:value="password"
          :placeholder="t('auth.register.passwordPlaceholder')"
          class="login__input"
          :disabled="loading"
        />
        <a-input-password
          v-model:value="confirmPassword"
          :placeholder="t('auth.register.confirmPasswordPlaceholder')"
          class="login__input"
          :disabled="loading"
        />
      </div>

      <div>
        <div class="login__flexer">
          <a-checkbox v-model:checked="agree" class="login__checkbox">
            {{ t("auth.register.iAgree") }}
          </a-checkbox>
        </div>
        <div class="login__buttons">
          <a-button
            type="primary"
            class="login__btn"
            html-type="submit"
            :loading="loading"
          >
            {{ t("auth.register.registerButton") }}
          </a-button>
          <div class="login__link">
            <p>{{ t("auth.register.alreadyAccount") }}</p>
            <NuxtLink to="/auth/login" class="login__register">
              {{ t("auth.register.signIn") }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>
