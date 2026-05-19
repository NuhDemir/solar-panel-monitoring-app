/**
 * AI Hub Screen - Central Intelligence Center
 * Single Responsibility: Displaying AI-driven insights and diagnostics
 */

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Brain, 
  Stethoscope, 
  TrendUp, 
  Lightning, 
  Robot
} from 'phosphor-react-native';

import { styles } from './AiHub.styles';
import { colors } from '../../core/theme';
import { useAiDiagnostics } from './hooks';
import { 
  AiChatModal, 
  SystemEngineerModal, 
  EfficiencyCoachModal,
  FutureForecastModal,
  FeatureCard, 
  DiagnosticItem 
} from './components';

const AiHubScreen = () => {
  const { diagnostics, loading, refresh } = useAiDiagnostics();
  const [isChatVisible, setIsChatVisible] = useState(false);
  const [isEngineerVisible, setIsEngineerVisible] = useState(false);
  const [isCoachVisible, setIsCoachVisible] = useState(false);
  const [isForecastVisible, setIsForecastVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refresh} colors={[colors.ai.main]} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Solar Intelligence</Text>
          <Text style={styles.subtitle}>Yapay Zeka Destekli Analiz Merkezi</Text>
        </View>

        {/* Hero Card - Opens Chat */}
        <TouchableOpacity 
          style={styles.identityCard} 
          activeOpacity={0.9} 
          onPress={() => setIsChatVisible(true)}
        >
          <View style={styles.identityContent}>
            <View style={styles.identityHeader}>
              <Brain size={32} color={colors.neutral.white} weight="fill" />
              <Text style={styles.identityTitle}>Gemini AI Asistan</Text>
            </View>
            <Text style={styles.identityText}>
              Sisteminiz anlık olarak izleniyor. Enerji verimliliğinizi artırmak için 
              sürekli analiz yapıyorum. Konuşmak için dokunun.
            </Text>
          </View>
          <Robot size={120} color={colors.neutral.white} weight="duotone" style={styles.identityBgIcon} />
        </TouchableOpacity>

        {/* Feature Grid */}
        <View style={styles.grid}>
          <FeatureCard 
            title="Sistem Mühendisi"
            description="Detaylı teknik analiz ve sağlık kontrolü."
            icon={Stethoscope}
            color={colors.primary.main}
            onPress={() => setIsEngineerVisible(true)}
          />
          <FeatureCard 
            title="Verimlilik Koçu"
            description="Üretim performansınızı artırma önerileri."
            icon={TrendUp}
            color={colors.success.main}
            onPress={() => setIsCoachVisible(true)} 
          />
          <FeatureCard 
            title="Gelecek Tahmini"
            description="What-If senaryoları ve üretim simülasyonu."
            icon={Lightning}
            color={colors.warning.main}
            onPress={() => setIsForecastVisible(true)} 
          />
        </View>

        {/* Live Diagnostics */}
        <Text style={styles.sectionTitle}>Canlı Teşhis Raporu</Text>
        <View style={styles.diagnosticList}>
          {diagnostics.map((item, index) => (
            <DiagnosticItem 
              key={index}
              label={item.label}
              status={item.status}
              message={item.message}
            />
          ))}
        </View>

      </ScrollView>

      {/* Chat Modal */}
      <AiChatModal 
        visible={isChatVisible} 
        onClose={() => setIsChatVisible(false)} 
      />

      {/* System Engineer Modal */}
      <SystemEngineerModal
        visible={isEngineerVisible}
        onClose={() => setIsEngineerVisible(false)}
      />

      <EfficiencyCoachModal
        visible={isCoachVisible}
        onClose={() => setIsCoachVisible(false)}
      />

      {/* Future Forecast Modal */}
      <FutureForecastModal
        visible={isForecastVisible}
        onClose={() => setIsForecastVisible(false)}
      />
    </SafeAreaView>
  );
};

export default AiHubScreen;
