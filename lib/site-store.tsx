"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { siteConfig as defaultSiteConfig } from "./site-config";
import { costumes as defaultCostumes, type Costume } from "./catalog";

export interface SiteConfigData {
  businessName: string;
  shortName: string;
  establishedYear: number;
  tagline: string;
  introText: string;
  whatsappNumber: string;
  phoneDisplay: string;
  email: string;
  address: string;
  hours: string;
  shippingNote: string;
  aboutStory: string;
}

export const defaultFullConfig: SiteConfigData = {
  ...defaultSiteConfig,
  aboutStory:
    "Founded in 1950, Radhey Shyam Costume Tailors began with a simple mission: to stitch authentic Indian classical dance costumes that honor tradition while giving performers complete freedom of movement on stage. Over three generations, our family workshop has dressed soloists, Arangetram graduates, university troupes, and cultural academies across India and abroad in Kathak, Bharatanatyam, Kuchipudi, Mohiniyattam, Odissi, regional Folk dances, and Contemporary stagewear.",
};

interface SiteStoreValue {
  config: SiteConfigData;
  costumes: Costume[];
  updateConfig: (next: SiteConfigData) => void;
  updateCostumes: (next: Costume[]) => void;
  resetAll: () => void;
  loaded: boolean;
}

const STORAGE_KEY_CONFIG = "rsct_site_config_v1";
const STORAGE_KEY_COSTUMES = "rsct_costumes_v2";

const SiteStoreContext = createContext<SiteStoreValue | null>(null);

export function SiteStoreProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<SiteConfigData>(defaultFullConfig);
  const [costumes, setCostumes] = useState<Costume[]>(defaultCostumes);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      localStorage.removeItem("rsct_costumes_v1");
      const savedConfig = localStorage.getItem(STORAGE_KEY_CONFIG);
      const savedCostumes = localStorage.getItem(STORAGE_KEY_COSTUMES);
      if (savedConfig) setConfig({ ...defaultFullConfig, ...JSON.parse(savedConfig) });
      if (savedCostumes) setCostumes(JSON.parse(savedCostumes));
    } catch {
      // ignore storage errors
    } finally {
      setLoaded(true);
    }
  }, []);

  const updateConfig = (next: SiteConfigData) => {
    setConfig(next);
    try {
      localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const updateCostumes = (next: Costume[]) => {
    setCostumes(next);
    try {
      localStorage.setItem(STORAGE_KEY_COSTUMES, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const resetAll = () => {
    setConfig(defaultFullConfig);
    setCostumes(defaultCostumes);
    try {
      localStorage.removeItem(STORAGE_KEY_CONFIG);
      localStorage.removeItem(STORAGE_KEY_COSTUMES);
    } catch {
      // ignore
    }
  };

  return (
    <SiteStoreContext.Provider
      value={{ config, costumes, updateConfig, updateCostumes, resetAll, loaded }}
    >
      {children}
    </SiteStoreContext.Provider>
  );
}

export function useSiteStore() {
  const ctx = useContext(SiteStoreContext);
  if (!ctx) {
    return {
      config: defaultFullConfig,
      costumes: defaultCostumes,
      updateConfig: () => {},
      updateCostumes: () => {},
      resetAll: () => {},
      loaded: true,
    };
  }
  return ctx;
}
