import { useLanguage } from './LanguageContext';
import { Temple, templeData } from './templeData';
import { HiddenGem, hiddenGems } from './hiddenGemsData';
import { getTranslatedTempleField } from './contentTranslations';

// Hook to get translated temple data
export function useTranslatedTemples(): Temple[] {
  const { language } = useLanguage();
  
  return templeData.map(temple => ({
    ...temple,
    name: getTranslatedTempleField(language, temple.id, 'name') || temple.name,
    location: getTranslatedTempleField(language, temple.id, 'location') || temple.location,
    locationCity: getTranslatedTempleField(language, temple.id, 'locationCity') || temple.locationCity,
    funFact: getTranslatedTempleField(language, temple.id, 'funFact') || temple.funFact,
    builtBy: getTranslatedTempleField(language, temple.id, 'builtBy') || temple.builtBy,
    dedicatedTo: getTranslatedTempleField(language, temple.id, 'dedicatedTo') || temple.dedicatedTo,
    architecture: getTranslatedTempleField(language, temple.id, 'architecture') || temple.architecture,
    description: getTranslatedTempleField(language, temple.id, 'description') || temple.description,
    mustSeeFeatures: temple.mustSeeFeatures.map((feature, index) => ({
      ...feature,
      title: getTranslatedTempleField(language, temple.id, `feature${index + 1}.title`) || feature.title,
      description: getTranslatedTempleField(language, temple.id, `feature${index + 1}.desc`) || feature.description,
    })),
  }));
}

// Hook to get a single translated temple
export function useTranslatedTemple(templeId: number): Temple | undefined {
  const temples = useTranslatedTemples();
  return temples.find(t => t.id === templeId);
}

// Hook to get translated hidden gems
export function useTranslatedHiddenGems(): HiddenGem[] {
  const { language } = useLanguage();
  
  // For now, return original data
  // This can be expanded with translations later
  return hiddenGems;
}