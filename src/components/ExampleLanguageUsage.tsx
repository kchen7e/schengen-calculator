import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useTranslation } from '../hooks/useLanguage';

// Example component demonstrating language system usage
const ExampleComponent: React.FC = () => {
  const { strings: t, language } = useTranslation();

  const handleButtonPress = () => {
    Alert.alert(t.success, t.appDescription);
  };

  return (
    <View>
      {/* Basic translation */}
      <Text>{t.appName}</Text>
      
      {/* Conditional translation */}
      <Text>
        {t.language}: {language === 'en' ? 'English' : 
                       language === 'es' ? 'Español' : 
                       language === 'fr' ? 'Français' : 
                       language === 'de' ? 'Deutsch' : 'Italiano'}
      </Text>
      
      {/* Button with translated text */}
      <TouchableOpacity onPress={handleButtonPress}>
        <Text>{t.settings}</Text>
      </TouchableOpacity>
      
      {/* Multi-line text */}
      <Text>
        {t.appDescription} {t.schengenRuleExplanation}
      </Text>
    </View>
  );
};

export default ExampleComponent;

/* 
Usage Pattern Summary:

1. Import the useTranslation hook
2. Destructure to get 'strings' (aliased as 't') and 'language'
3. Use t.keyName for any translatable text
4. The component automatically updates when language changes
5. For Alert messages, use t.error, t.success, etc.

Key Benefits:
- Type-safe: TypeScript will catch typos in translation keys
- Automatic updates: No manual refresh needed when language changes
- Consistent: Same pattern across all components
- Fallback: Always falls back to English if translation missing
*/
