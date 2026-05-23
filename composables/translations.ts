type TranslationMap = Record<string, string>;

const isRecord = (value: unknown): value is Record<string, any> =>
  Boolean(value) && typeof value === "object" && !Array.isArray(value);

const readText = (value: unknown) =>
  typeof value === "string" || typeof value === "number" ? String(value) : "";

const getGroupName = (item: Record<string, any>) =>
  readText(item.group?.name) ||
  readText(item.dictionaryGroup?.name) ||
  readText(item.groupName) ||
  readText(item.name);

const normalizeTranslations = (
  payload: unknown,
  parentGroup = ""
): TranslationMap => {
  const map: TranslationMap = {};

  if (Array.isArray(payload)) {
    for (const item of payload) {
      Object.assign(map, normalizeTranslations(item, parentGroup));
    }
    return map;
  }

  if (!isRecord(payload)) {
    return map;
  }

  const groupName = getGroupName(payload) || parentGroup;
  const key = readText(payload.keyword) || readText(payload.key);
  const value = readText(payload.value) || readText(payload.text);

  if (key && value) {
    map[key.includes(".") || !groupName ? key : `${groupName}.${key}`] = value;
  }

  const nestedSources = [
    payload.data,
    payload.content,
    payload.translations,
    payload.groups,
    payload.dictionaryGroups,
    payload.dictionaries,
    payload.dictionary,
    payload.items,
  ];

  for (const source of nestedSources) {
    Object.assign(map, normalizeTranslations(source, groupName));
  }

  for (const [flatKey, flatValue] of Object.entries(payload)) {
    if (typeof flatValue === "string" && flatKey.includes(".")) {
      map[flatKey] = flatValue;
    }
  }

  return map;
};

export const useTranslations = () => {
  const translations = useState<TranslationMap>("translations", () => ({}));
  const config = useRuntimeConfig();
  const API_BASE = useApiBase();

  const loadTranslations = async () => {
    if (Object.keys(translations.value).length > 0) {
      return;
    }

    try {
      const data = await $fetch<unknown>(
        `${API_BASE}/api/v1/common/translations`,
        {
          params: {
            type: config.public.dictionaryType,
          },
        }
      );
      translations.value = normalizeTranslations(data);

      if (import.meta.client) {
        localStorage.setItem("translations", JSON.stringify(translations.value));
      }
    } catch (error) {
      console.error("Failed to load translations from API, using cache:", error);

      if (import.meta.client) {
        const stored = localStorage.getItem("translations");
        if (stored) {
          translations.value = JSON.parse(stored);
        }
      }
    }
  };

  const t = (key: string) => translations.value[key] || key;

  return { t, loadTranslations };
};
