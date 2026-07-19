/**
 * KnowledgeContext.jsx
 * ---------------------------------------------------------------------------
 * لایه‌ی وضعیت بالای knowledgeLoader.js. مسئول:
 *  - بارگذاری manifest در شروع برنامه
 *  - بارگذاری تنبل دسته‌ها هنگام نیاز (loadCategories)
 *  - نگه‌داری مدخل‌های سفارشی (ساخته‌شده در پنل مدیریت) در storage، جدا از
 *    فایل‌های اصلی JSON — طبق طراحی اصلی، این‌ها هرگز فایل‌های public/knowledge
 *    را تغییر نمی‌دهند؛ فقط در حافظه/localStorage تزریق می‌شوند. برای انتقال
 *    دائمی به بانک اصلی، از Export در پنل مدیریت استفاده کنید.
 * ---------------------------------------------------------------------------
 */
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getManifest, loadCategories, injectEntry, removeEntry } from "../engine/knowledgeLoader.js";
import { storageAdapter } from "../storage/storageAdapter.js";
import { STORAGE_KEYS } from "../storage/keys.js";

const KnowledgeContext = createContext(null);

export function KnowledgeProvider({ children }) {
  const [manifest, setManifest] = useState(null);
  const [manifestError, setManifestError] = useState(null);
  const [loadedCategories, setLoadedCategories] = useState({}); // categoryId -> entries[]
  const [loadingCategories, setLoadingCategories] = useState(new Set());

  useEffect(() => {
    (async () => {
      try {
        const m = await getManifest();
        setManifest(m);
      } catch (e) {
        setManifestError(e.message);
      }
      // بازیابی مدخل‌های سفارشی ذخیره‌شده از نشست‌های قبلی
      const custom = await storageAdapter.get(STORAGE_KEYS.CUSTOM_ENTRIES, {});
      Object.entries(custom).forEach(([categoryId, entries]) => {
        entries.forEach((entry) => injectEntry(categoryId, entry));
      });
    })();
  }, []);

  const ensureCategoriesLoaded = useCallback(async (categoryIds) => {
    const missing = categoryIds.filter((id) => !loadedCategories[id]);
    if (!missing.length) return;
    setLoadingCategories((s) => new Set([...s, ...missing]));
    const result = await loadCategories(missing);
    setLoadedCategories((prev) => ({ ...prev, ...result }));
    setLoadingCategories((s) => {
      const next = new Set(s);
      missing.forEach((id) => next.delete(id));
      return next;
    });
  }, [loadedCategories]);

  const addCustomEntry = useCallback(async (categoryId, entry) => {
    injectEntry(categoryId, entry);
    setLoadedCategories((prev) => ({
      ...prev,
      [categoryId]: [...(prev[categoryId] || []), entry],
    }));
    const custom = await storageAdapter.get(STORAGE_KEYS.CUSTOM_ENTRIES, {});
    custom[categoryId] = [...(custom[categoryId] || []), entry];
    await storageAdapter.set(STORAGE_KEYS.CUSTOM_ENTRIES, custom);
  }, []);

  const deleteEntry = useCallback(async (categoryId, entryId) => {
    removeEntry(categoryId, entryId);
    setLoadedCategories((prev) => ({
      ...prev,
      [categoryId]: (prev[categoryId] || []).filter((e) => e.id !== entryId),
    }));
    const custom = await storageAdapter.get(STORAGE_KEYS.CUSTOM_ENTRIES, {});
    if (custom[categoryId]) {
      custom[categoryId] = custom[categoryId].filter((e) => e.id !== entryId);
      await storageAdapter.set(STORAGE_KEYS.CUSTOM_ENTRIES, custom);
    }
  }, []);

  return (
    <KnowledgeContext.Provider
      value={{
        manifest,
        manifestError,
        categories: manifest?.categories || [],
        loadedCategories,
        loadingCategories,
        ensureCategoriesLoaded,
        addCustomEntry,
        deleteEntry,
      }}
    >
      {children}
    </KnowledgeContext.Provider>
  );
}

export function useKnowledge() {
  const ctx = useContext(KnowledgeContext);
  if (!ctx) throw new Error("useKnowledge باید داخل KnowledgeProvider استفاده شود");
  return ctx;
}
