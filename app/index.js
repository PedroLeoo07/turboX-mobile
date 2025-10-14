import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  Dimensions,
  StatusBar 
} from 'react-native';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [stats] = useState({
    totalUsers: 0,
    totalCars: 0,
    totalModifications: 0
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* HERO SECTION */}
        <LinearGradient
          colors={['#0a0a0a', '#1a0505', '#0a0a0a']}
          style={styles.hero}
        >
          <View style={styles.heroContent}>
            {/* Hero Left */}
            <View style={styles.heroLeft}>
              <View style={styles.heroTitleContainer}>
                <Text style={styles.titleWord1}>Simule.</Text>
                <Text style={styles.titleWord2}>Prepare.</Text>
                <Text style={styles.titleWord3}>Acelere.</Text>
              </View>
              
              <Text style={styles.heroSubtitle}>
                O simulador de preparações automotivas mais avançado do Brasil. 
                Transforme qualquer carro em uma máquina de alta performance.
              </Text>
              
              <View style={styles.heroButtons}>
                <TouchableOpacity style={styles.primaryBtn}>
                  <Text style={styles.primaryBtnText}>Começar Simulação</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.secondaryBtn}>
                  <Text style={styles.secondaryBtnText}>Explorar Carros</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.stats}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>50+</Text>
                  <Text style={styles.statLabel}>Carros</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>200+</Text>
                  <Text style={styles.statLabel}>Upgrades</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>∞</Text>
                  <Text style={styles.statLabel}>Possibilidades</Text>
                </View>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* FEATURES SECTION */}
        <View style={styles.features}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Por que escolher o TurboX?</Text>
            <Text style={styles.sectionSubtitle}>
              A plataforma mais completa para simular preparações automotivas
            </Text>
          </View>
          
          <View style={styles.featuresGrid}>
            <TouchableOpacity style={styles.featureCard}>
              <View style={styles.cardTop}>
                <Text style={styles.featureIcon}>🚗</Text>
                <View style={styles.featureBadge}>
                  <Text style={styles.featureBadgeText}>50+ Modelos</Text>
                </View>
              </View>
              <Text style={styles.featureTitle}>Catálogo Completo</Text>
              <Text style={styles.featureDesc}>
                Desde hatchbacks até supercarros. Cada modelo com 
                especificações técnicas reais e dados precisos.
              </Text>
              <View style={styles.featureFooter}>
                <Text style={styles.featureFooterText}>Explorar modelos →</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.featureCard}>
              <View style={styles.cardTop}>
                <Text style={styles.featureIcon}>⚙️</Text>
                <View style={styles.featureBadge}>
                  <Text style={styles.featureBadgeText}>200+ Peças</Text>
                </View>
              </View>
              <Text style={styles.featureTitle}>Sistema de Upgrades</Text>
              <Text style={styles.featureDesc}>
                Turbos, intercoolers, escape, injeção, suspensão e muito mais. 
                Cada upgrade calculado com precisão real.
              </Text>
              <View style={styles.featureFooter}>
                <Text style={styles.featureFooterText}>Começar upgrade →</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.featureCard}>
              <View style={styles.cardTop}>
                <Text style={styles.featureIcon}>📊</Text>
                <View style={styles.featureBadge}>
                  <Text style={styles.featureBadgeText}>Tempo Real</Text>
                </View>
              </View>
              <Text style={styles.featureTitle}>Simulação Avançada</Text>
              <Text style={styles.featureDesc}>
                Veja instantaneamente como cada modificação impacta 
                potência, torque, 0-100km/h e consumo.
              </Text>
              <View style={styles.featureFooter}>
                <Text style={styles.featureFooterText}>Testar agora →</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* i30 SHOWCASE SECTION */}
        <LinearGradient
          colors={['#0a0a0a', '#1a1a1a', '#0d0d0d']}
          style={styles.i30Showcase}
        >
          <View style={styles.i30SectionHeader}>
            <View style={styles.i30Badge}>
              <Text style={styles.i30BadgeText}>CARRO EM DESTAQUE</Text>
            </View>
            <Text style={styles.i30SectionTitle}>Conheça o Futuro da Performance</Text>
            <Text style={styles.i30SectionSubtitle}>
              Descubra por que o Hyundai i30 é a escolha perfeita para entusiastas
            </Text>
          </View>

          <View style={styles.i30Content}>
            <View style={styles.i30Info}>
              <View style={styles.i30Header}>
                <Text style={styles.i30Brand}>Hyundai</Text>
                <Text style={styles.i30Model}>i30</Text>
                <Text style={styles.i30Subtitle}>
                  O hatchback esportivo que combina design, tecnologia e performance.
                </Text>
              </View>

              <View style={styles.i30Features}>
                <View style={styles.i30Feature}>
                  <Text style={styles.i30FeatureIcon}>🔧</Text>
                  <View style={styles.featureContent}>
                    <Text style={styles.featureContentTitle}>Motor Aspirado</Text>
                    <Text style={styles.featureContentDesc}>2.0 MPFI com 145 cv</Text>
                  </View>
                </View>

                <View style={styles.i30Feature}>
                  <Text style={styles.i30FeatureIcon}>⚡</Text>
                  <View style={styles.featureContent}>
                    <Text style={styles.featureContentTitle}>Performance</Text>
                    <Text style={styles.featureContentDesc}>0-100 km/h em 9.5s</Text>
                  </View>
                </View>

                <View style={styles.i30Feature}>
                  <Text style={styles.i30FeatureIcon}>🏁</Text>
                  <View style={styles.featureContent}>
                    <Text style={styles.featureContentTitle}>Velocidade Máxima</Text>
                    <Text style={styles.featureContentDesc}>205 km/h</Text>
                  </View>
                </View>

                <View style={styles.i30Feature}>
                  <Text style={styles.i30FeatureIcon}>⛽</Text>
                  <View style={styles.featureContent}>
                    <Text style={styles.featureContentTitle}>Consumo</Text>
                    <Text style={styles.featureContentDesc}>7 km/l cidade</Text>
                  </View>
                </View>
              </View>

              <View style={styles.i30Actions}>
                <TouchableOpacity style={styles.i30PrimaryBtn}>
                  <Text style={styles.i30PrimaryBtnText}>Simular Preparação</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.i30SecondaryBtn}>
                  <Text style={styles.i30SecondaryBtnText}>Ver Detalhes</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* CTA SECTION */}
        <View style={styles.cta}>
          <Text style={styles.ctaTitle}>Pronto para Acelerar?</Text>
          <Text style={styles.ctaSubtitle}>
            Comece agora e descubra o potencial máximo do seu carro dos sonhos
          </Text>
          <View style={styles.ctaButtons}>
            <TouchableOpacity style={styles.ctaPrimary}>
              <Text style={styles.ctaPrimaryText}>Simular Agora</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ctaSecondary}>
              <Text style={styles.ctaSecondaryText}>Ver Carros</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <View style={styles.footerContent}>
            <View style={styles.footerLeft}>
              <Text style={styles.footerLogo}>TurboX</Text>
              <Text style={styles.footerDesc}>
                Simulador de preparações automotivas
              </Text>
            </View>
          </View>
          <View style={styles.footerBottom}>
            <Text style={styles.footerBottomText}>
              © 2025 TurboX. Desenvolvido para os amantes da velocidade.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollView: {
    flex: 1,
  },
  
  // HERO SECTION
  hero: {
    minHeight: 600,
    padding: 20,
    paddingTop: 40,
  },
  heroContent: {
    flex: 1,
  },
  heroLeft: {
    flex: 1,
  },
  heroTitleContainer: {
    marginBottom: 20,
  },
  titleWord1: {
    fontSize: 48,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 5,
  },
  titleWord2: {
    fontSize: 48,
    fontWeight: '900',
    color: '#cccccc',
    marginBottom: 5,
  },
  titleWord3: {
    fontSize: 48,
    fontWeight: '900',
    color: '#ff0000',
    marginBottom: 5,
  },
  heroSubtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#b0b0b0',
    marginBottom: 30,
  },
  heroButtons: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 40,
  },
  primaryBtn: {
    flex: 1,
    backgroundColor: '#ff0000',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  primaryBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryBtn: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  secondaryBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ff0000',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#888888',
    textTransform: 'uppercase',
  },
  
  // FEATURES SECTION
  features: {
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  sectionHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 10,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
  },
  featuresGrid: {
    gap: 20,
  },
  featureCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 20,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  featureIcon: {
    fontSize: 40,
  },
  featureBadge: {
    backgroundColor: 'rgba(255, 0, 0, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 0, 0, 0.3)',
  },
  featureBadgeText: {
    color: '#ff0000',
    fontSize: 10,
    fontWeight: '600',
  },
  featureTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 10,
  },
  featureDesc: {
    fontSize: 14,
    color: '#b0b0b0',
    lineHeight: 20,
    marginBottom: 15,
  },
  featureFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featureFooterText: {
    color: '#ff0000',
    fontSize: 14,
    fontWeight: '600',
  },
  
  // i30 SHOWCASE SECTION
  i30Showcase: {
    padding: 20,
    paddingVertical: 60,
  },
  i30SectionHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  i30Badge: {
    backgroundColor: '#ff4500',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 50,
    marginBottom: 20,
  },
  i30BadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
  },
  i30SectionTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 15,
  },
  i30SectionSubtitle: {
    fontSize: 16,
    color: '#dddddd',
    textAlign: 'center',
    lineHeight: 24,
  },
  i30Content: {
    marginTop: 20,
  },
  i30Info: {
    padding: 10,
  },
  i30Header: {
    marginBottom: 30,
  },
  i30Brand: {
    fontSize: 18,
    color: '#888888',
    fontWeight: '400',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  i30Model: {
    fontSize: 42,
    fontWeight: '800',
    color: '#ff4500',
    textTransform: 'uppercase',
    letterSpacing: 3,
    marginVertical: 5,
  },
  i30Subtitle: {
    fontSize: 16,
    color: '#cccccc',
    lineHeight: 24,
    marginTop: 10,
  },
  i30Features: {
    gap: 15,
    marginBottom: 30,
  },
  i30Feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    padding: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 69, 0, 0.2)',
  },
  i30FeatureIcon: {
    fontSize: 30,
  },
  featureContent: {
    flex: 1,
  },
  featureContentTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 3,
  },
  featureContentDesc: {
    fontSize: 12,
    color: '#aaaaaa',
  },
  i30Actions: {
    gap: 15,
    marginTop: 20,
  },
  i30PrimaryBtn: {
    backgroundColor: '#ff4500',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#ff4500',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  i30PrimaryBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  i30SecondaryBtn: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ff4500',
  },
  i30SecondaryBtnText: {
    color: '#ff4500',
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  
  // CTA SECTION
  cta: {
    padding: 40,
    backgroundColor: 'rgba(255, 0, 0, 0.05)',
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 10,
  },
  ctaSubtitle: {
    fontSize: 16,
    color: '#b0b0b0',
    textAlign: 'center',
    marginBottom: 30,
  },
  ctaButtons: {
    flexDirection: 'row',
    gap: 20,
  },
  ctaPrimary: {
    flex: 1,
    backgroundColor: '#ff0000',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  ctaPrimaryText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  ctaSecondary: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  ctaSecondaryText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  
  // FOOTER
  footer: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 30,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  footerContent: {
    marginBottom: 20,
  },
  footerLeft: {
    alignItems: 'center',
  },
  footerLogo: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ff0000',
    marginBottom: 10,
  },
  footerDesc: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'center',
  },
  footerBottom: {
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
  },
  footerBottomText: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
  },
});
