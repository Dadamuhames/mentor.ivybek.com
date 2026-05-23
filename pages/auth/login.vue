<script setup>
import { message } from "ant-design-vue";

definePageMeta({
  layout: "auth",
});

const { login } = useAuth();

const username = ref("");
const password = ref("");
const remember = ref(false);
const loading = ref(false);

const { t } = useTranslations();

const handleLogin = async () => {
  if (!username.value || !password.value) {
    message.error("Заполните все поля");
    return;
  }

  loading.value = true;

  const result = await login(username.value, password.value, remember.value);

  loading.value = false;

  if (result.success) {
    message.success("Вход выполнен успешно!");
    navigateTo("/");
  } else {
    message.error(result.error);
  }
};
</script>

<template>
  <div>
    <div class="login__header">
      <h4 class="login__title">{{ t("auth.login.title") }}</h4>
      <p class="login__sub">{{ t("auth.login.subtitle") }}</p>
    </div>
    <form class="login__form" @submit.prevent="handleLogin">
      <a-input
        v-model:value="username"
        :placeholder="t('auth.login.usernamePlaceholder')"
        class="login__input"
        :disabled="loading"
      />
      <a-input-password
        v-model:value="password"
        :placeholder="t('auth.login.passwordPlaceholder')"
        class="login__input"
        :disabled="loading"
      />

      <!-- <div class="login__flexer">
            <a-checkbox v-model:checked="remember" class="login__checkbox">
              Remember me
            </a-checkbox>
            <NuxtLink to="/auth/forgot" class="login__forgot">
              Forgot Password?
            </NuxtLink>
          </div> -->
      <div class="login__buttons">
        <a-button
          type="primary"
          class="login__btn"
          html-type="submit"
          :loading="loading"
        >
          {{ t("auth.login.submit") }}
        </a-button>
        <div class="login__link">
          <p>{{ t("auth.login.noAccount") }}</p>
          <NuxtLink to="/auth/register" class="login__register">
            {{ t("auth.login.signUp") }}
          </NuxtLink>
        </div>
      </div>
    </form>
  </div>
</template>
