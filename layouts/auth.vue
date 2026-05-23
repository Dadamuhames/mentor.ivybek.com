<script setup>
const { t } = useTranslations();

useHead({
  link: [
    {
      rel: "preload",
      as: "image",
      href: "/images/login.svg",
      fetchpriority: "high",
    },
    {
      rel: "preload",
      as: "image",
      href: "/images/brand.svg",
      fetchpriority: "high",
    },
  ],
});
</script>

<template>
  <div class="auth-page auth">
    <div class="auth__wrapper">
      <aside class="auth__media">
        <img
          src="/images/login.svg"
          :alt="t('auth.login.illustrationAlt')"
          width="500"
          height="500"
          loading="eager"
          fetchpriority="high"
          decoding="sync"
        />
        <p class="auth__type">{{ t("auth.login.platform") }}</p>
      </aside>

      <main class="auth__body">
        <div class="auth__logo">
          <img
            src="/images/brand.svg"
            :alt="t('auth.login.logoAlt')"
            width="292"
            height="98"
            loading="eager"
            fetchpriority="high"
            decoding="sync"
          />
        </div>
        <div class="auth__content">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<style>
.auth-page {
  display: flex;
  justify-content: center;
  height: 100vh;
  background: #f3f4f6;
}

.auth__wrapper {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  padding: 40px;
  width: 100%;
}

.auth__media {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 140px;
  background: var(--blue);
  border-radius: 24px;
  box-shadow: 0 0 34.8px 10px #ffffff8f inset;
  min-height: 0;
}

.auth__media img {
  width: 480px;
  height: auto;
  object-fit: contain;
  object-position: center;
  mix-blend-mode: luminosity;
  transform: translateZ(0);
}

.auth__type {
  font-weight: 500;
  font-size: 24px;
  line-height: 1;
  text-align: center;
  text-transform: uppercase;
  color: white;
  letter-spacing: 1px;
}

.auth__body {
  width: 100%;
  height: 100%;
  background: #ffffff;
  border-radius: 24px;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.auth__logo {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
}

.auth__logo img {
  width: 292px;
  height: 98px;
  object-fit: contain;
  object-position: center;
  transform: translateZ(0);
}

.auth__content {
  min-width: 480px;
  max-width: 90%;
  margin: 0 auto;
  width: 100%;
}

.login__header {
  margin-bottom: 16px;
}

.login__title {
  font-weight: 600;
  font-size: 24px;
  line-height: 32px;
  margin-bottom: 8px;
}

.login__sub {
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: var(--light-grey);
}

.login__form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.login__items {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.login__input {
  width: 100%;
  height: 48px;
  border-radius: 12px;
}

.login__flexer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.login__checkbox .ant-checkbox-inner {
  width: 16px;
  height: 16px;
  border-radius: 4px;
}

.login__buttons {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.login__btn {
  width: 100%;
  height: 48px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
}

.login__link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--light-grey);
}

.login__register {
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  color: var(--black);
}
</style>
