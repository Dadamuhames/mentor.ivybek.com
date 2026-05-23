<script setup>
import { message } from "ant-design-vue";

definePageMeta({
  layout: "auth",
});

const { forgotPassword } = useAuth();

const email = ref("");
const loading = ref(false);
const sent = ref(false);

const { t } = useTranslations();

const handleForgot = async () => {
  if (!email.value) {
    message.error("Введите email");
    return;
  }

  loading.value = true;

  const result = await forgotPassword(email.value);

  loading.value = false;

  if (result.success) {
    sent.value = true;
    message.success("Email sent successfully");
  } else {
    message.error(result.error);
  }
};
</script>

<template>
  <div>
    <div class="login__header">
      <h4 class="login__title">{{ t("auth.forgot.title") }}</h4>
      <p class="login__sub" v-if="!sent">
        {{ t("auth.forgot.enterEmailInstructions") }}
      </p>
      <p class="login__sub" v-else style="color: var(--primary)">
        {{ t("auth.forgot.checkEmailInstructions") }}
      </p>
    </div>
    <form class="login__form" @submit.prevent="handleForgot" v-if="!sent">
      <a-input
        v-model:value="email"
        type="email"
        :placeholder="t('auth.forgot.emailPlaceholder')"
        class="login__input"
        :disabled="loading"
      />

      <div class="login__buttons">
        <a-button
          type="primary"
          class="login__btn"
          html-type="submit"
          :loading="loading"
        >
          {{ t("auth.forgot.sendResetLink") }}
        </a-button>
        <div class="login__link">
          <NuxtLink to="/auth/login" class="login__register">
            {{ t("auth.forgot.backToLogin") }}
          </NuxtLink>
        </div>
      </div>
    </form>
    <div v-else class="login__buttons">
      <NuxtLink to="/auth/login">
        <a-button type="primary" class="login__btn">
          {{ t("auth.forgot.backToLogin") }}
        </a-button>
      </NuxtLink>
    </div>
  </div>
</template>
