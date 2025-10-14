import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function CarDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Mock car data - em produção viria de uma API ou estado global
  const car = {
    id: 1,
    brand: 'Nissan',
    model: 'GT-R',
    year: 2023,
    icon: '🏎️',
    power: 565,
    torque: 637,
    acceleration: 2.7,
    price: 'R$ 850.000',
    category: 'Supercar',
    engine: '3.8L V6 Twin-Turbo',
    drivetrain: 'AWD',
    transmission: 'DCT',
    topSpeed: 315,
  };

  const specifications = [
    { label: 'Potência', value: `${car.power} cv`, icon: '⚡' },
    { label: 'Torque', value: `${car.torque} Nm`, icon: '💪' },
    { label: 'Aceleração 0-100', value: `${car.acceleration}s`, icon: '🏁' },
    { label: 'Ano', value: car.year, icon: '📅' },
    { label: 'Motor', value: car.engine, icon: '🔧' },
    { label: 'Categoria', value: car.category, icon: '🏆' }
  ];

  const features = [
    'Motor Turbo de Alta Performance',
    'Sistema de Tração Inteligente',
    'Freios de Alto Desempenho',
    'Suspensão Esportiva Ajustável',
    'Diferencial de Deslizamento Limitado',
    'Sistema de Escapamento Esportivo'
  ];

  const handleSimulate = () => {
    Alert.alert(
      '🏎️ Iniciar Simulação',
      `Deseja simular upgrades para o ${car.brand} ${car.model}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: '⚙️ Iniciar',
          onPress: () => router.push('/simulation')
        }
      ]
    );
  };

  const handleFavorite = () => {
    Alert.alert('❤️ Favoritos', `${car.brand} ${car.model} adicionado aos favoritos!`);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#000000', '#1a0000', '#330000', '#1a0000', '#000000']}
        style={styles.gradient}
      >
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {/* HEADER */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Text style={styles.backButtonText}>← Voltar</Text>
            </TouchableOpacity>
          </View>

          {/* CAR HERO */}
          <View style={styles.carHero}>
            <View style={styles.carImageContainer}>
              <Text style={styles.carIcon}>{car.icon}</Text>
            </View>

            <View style={styles.carMainInfo}>
              <Text style={styles.carTitle}>
                {car.brand} <Text style={styles.carModel}>{car.model}</Text>
              </Text>
              <Text style={styles.carYear}>{car.year}</Text>
              <Text style={styles.carPrice}>{car.price}</Text>

              {/* QUICK STATS */}
              <View style={styles.quickStats}>
                <View style={styles.quickStat}>
                  <Text style={styles.quickStatValue}>{car.power}</Text>
                  <Text style={styles.quickStatLabel}>CV</Text>
                </View>
                <View style={styles.quickStat}>
                  <Text style={styles.quickStatValue}>{car.torque}</Text>
                  <Text style={styles.quickStatLabel}>Nm</Text>
                </View>
                <View style={styles.quickStat}>
                  <Text style={styles.quickStatValue}>{car.acceleration}</Text>
                  <Text style={styles.quickStatLabel}>0-100s</Text>
                </View>
              </View>

              {/* ACTION BUTTONS */}
              <View style={styles.actionButtons}>
                <TouchableOpacity 
                  style={styles.simulateButton}
                  onPress={handleSimulate}
                >
                  <Text style={styles.simulateButtonText}>⚙️ Iniciar Simulação</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.favoriteButton}
                  onPress={handleFavorite}
                >
                  <Text style={styles.favoriteButtonText}>❤️</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* SPECIFICATIONS */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Especificações Técnicas</Text>
            <View style={styles.specsGrid}>
              {specifications.map((spec, index) => (
                <View key={index} style={styles.specCard}>
                  <Text style={styles.specIcon}>{spec.icon}</Text>
                  <View style={styles.specInfo}>
                    <Text style={styles.specLabel}>{spec.label}</Text>
                    <Text style={styles.specValue}>{spec.value}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* PERFORMANCE */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Performance Base</Text>
            <View style={styles.performanceGrid}>
              <LinearGradient
                colors={['rgba(255, 0, 0, 0.15)', 'rgba(0, 0, 0, 0.3)']}
                style={styles.performanceCard}
              >
                <Text style={styles.performanceIcon}>⚡</Text>
                <Text style={styles.performanceCardTitle}>Potência Original</Text>
                <Text style={styles.performanceValue}>{car.power} CV</Text>
                <Text style={styles.performanceDescription}>
                  Configuração de fábrica otimizada
                </Text>
              </LinearGradient>

              <LinearGradient
                colors={['rgba(255, 0, 0, 0.15)', 'rgba(0, 0, 0, 0.3)']}
                style={styles.performanceCard}
              >
                <Text style={styles.performanceIcon}>💪</Text>
                <Text style={styles.performanceCardTitle}>Torque Máximo</Text>
                <Text style={styles.performanceValue}>{car.torque} Nm</Text>
                <Text style={styles.performanceDescription}>
                  Força disponível em todas as RPM
                </Text>
              </LinearGradient>

              <LinearGradient
                colors={['rgba(255, 0, 0, 0.15)', 'rgba(0, 0, 0, 0.3)']}
                style={styles.performanceCard}
              >
                <Text style={styles.performanceIcon}>🏁</Text>
                <Text style={styles.performanceCardTitle}>Aceleração</Text>
                <Text style={styles.performanceValue}>{car.acceleration}s</Text>
                <Text style={styles.performanceDescription}>
                  Tempo de 0 a 100 km/h
                </Text>
              </LinearGradient>
            </View>
          </View>

          {/* FEATURES */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Características Principais</Text>
            <View style={styles.featuresList}>
              {features.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Text style={styles.featureCheck}>✓</Text>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* UPGRADE TEASER */}
          <LinearGradient
            colors={['rgba(255, 0, 0, 0.2)', 'rgba(0, 0, 0, 0.4)']}
            style={styles.upgradeTeaser}
          >
            <Text style={styles.sectionTitle}>Potencial de Upgrade</Text>
            
            <View style={styles.upgradeContent}>
              <View style={styles.upgradeInfo}>
                <Text style={styles.upgradeTitle}>
                  🚀 Transforme este carro em uma máquina!
                </Text>
                <Text style={styles.upgradeDescription}>
                  Com nossa simulação avançada, você pode testar diferentes configurações 
                  de upgrades e ver como elas afetam a performance do seu carro em tempo real.
                </Text>
                
                <View style={styles.upgradeFeatures}>
                  <Text style={styles.upgradeFeatureItem}>✓ Simulação de Stage 1, 2 e 3</Text>
                  <Text style={styles.upgradeFeatureItem}>✓ Upgrades de motor, turbo e escape</Text>
                  <Text style={styles.upgradeFeatureItem}>✓ Gráficos de performance antes/depois</Text>
                  <Text style={styles.upgradeFeatureItem}>✓ Salvar e compartilhar suas builds</Text>
                </View>
              </View>

              <View style={styles.upgradeActions}>
                <TouchableOpacity 
                  style={styles.startSimulationButton}
                  onPress={handleSimulate}
                >
                  <Text style={styles.startSimulationButtonText}>
                    🔥 Começar Simulação
                  </Text>
                </TouchableOpacity>

                <View style={styles.upgradeStats}>
                  <View style={styles.upgradeStat}>
                    <Text style={styles.upgradeStatText}>Potencial: +200 CV</Text>
                  </View>
                  <View style={styles.upgradeStat}>
                    <Text style={styles.upgradeStatText}>Aceleração: -2.0s</Text>
                  </View>
                </View>
              </View>
            </View>
          </LinearGradient>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },

  // HEADER
  header: {
    padding: 20,
    paddingTop: 10,
  },
  backButton: {
    backgroundColor: 'rgba(255, 0, 0, 0.2)',
    borderWidth: 2,
    borderColor: 'rgba(255, 0, 0, 0.5)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },

  // CAR HERO
  carHero: {
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  carImageContainer: {
    width: 200,
    height: 200,
    backgroundColor: 'rgba(255, 0, 0, 0.1)',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 0, 0, 0.3)',
    marginBottom: 25,
  },
  carIcon: {
    fontSize: 100,
  },
  carMainInfo: {
    width: '100%',
    alignItems: 'center',
  },
  carTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 5,
  },
  carModel: {
    color: '#ff0000',
  },
  carYear: {
    fontSize: 18,
    color: '#888888',
    marginBottom: 10,
  },
  carPrice: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ff0000',
    marginBottom: 25,
  },

  // QUICK STATS
  quickStats: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 25,
    width: '100%',
    justifyContent: 'center',
  },
  quickStat: {
    flex: 1,
    backgroundColor: 'rgba(255, 0, 0, 0.1)',
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 0, 0, 0.3)',
    alignItems: 'center',
  },
  quickStatValue: {
    fontSize: 24,
    fontWeight: '900',
    color: '#ff0000',
    marginBottom: 5,
  },
  quickStatLabel: {
    fontSize: 12,
    color: '#cccccc',
    textTransform: 'uppercase',
  },

  // ACTION BUTTONS
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  simulateButton: {
    flex: 3,
    backgroundColor: '#ff0000',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 8,
  },
  simulateButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  favoriteButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: 'rgba(255, 0, 0, 0.5)',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
  },
  favoriteButtonText: {
    fontSize: 20,
  },

  // SECTIONS
  section: {
    marginHorizontal: 20,
    marginBottom: 35,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#ff0000',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: 'rgba(255, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },

  // SPECIFICATIONS
  specsGrid: {
    gap: 15,
  },
  specCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    padding: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 0, 0, 0.2)',
  },
  specIcon: {
    fontSize: 30,
    width: 40,
    textAlign: 'center',
  },
  specInfo: {
    flex: 1,
  },
  specLabel: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 3,
    textTransform: 'uppercase',
  },
  specValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },

  // PERFORMANCE
  performanceGrid: {
    gap: 20,
  },
  performanceCard: {
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 0, 0, 0.3)',
    alignItems: 'center',
  },
  performanceIcon: {
    fontSize: 40,
    marginBottom: 15,
  },
  performanceCardTitle: {
    fontSize: 16,
    color: '#ff0000',
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },
  performanceValue: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 10,
  },
  performanceDescription: {
    fontSize: 13,
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: 18,
  },

  // FEATURES
  featuresList: {
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    padding: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 0, 0, 0.2)',
  },
  featureCheck: {
    color: '#ff0000',
    fontSize: 18,
    fontWeight: '700',
  },
  featureText: {
    flex: 1,
    color: '#ffffff',
    fontSize: 14,
  },

  // UPGRADE TEASER
  upgradeTeaser: {
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 25,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: 'rgba(255, 0, 0, 0.3)',
  },
  upgradeContent: {
    gap: 25,
  },
  upgradeInfo: {
    gap: 15,
  },
  upgradeTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ff0000',
    textAlign: 'center',
    marginBottom: 5,
  },
  upgradeDescription: {
    fontSize: 14,
    color: '#cccccc',
    lineHeight: 22,
    textAlign: 'center',
  },
  upgradeFeatures: {
    gap: 8,
    marginTop: 10,
  },
  upgradeFeatureItem: {
    fontSize: 13,
    color: '#ffffff',
    lineHeight: 20,
  },

  // UPGRADE ACTIONS
  upgradeActions: {
    gap: 15,
  },
  startSimulationButton: {
    backgroundColor: '#ff0000',
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  startSimulationButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  upgradeStats: {
    gap: 10,
  },
  upgradeStat: {
    backgroundColor: 'rgba(255, 0, 0, 0.2)',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  upgradeStatText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
});
