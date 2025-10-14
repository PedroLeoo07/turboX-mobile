import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  TextInput,
  Alert,
  Dimensions
} from 'react-native';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const upgradeOptions = [
  { id: 'intake', name: 'Filtro de Ar Esportivo', cost: 'R$ 500', icon: '🔧', power: 30, torque: 40, accel: 0.18 },
  { id: 'exhaust', name: 'Escape Esportivo', cost: 'R$ 2.500', icon: '💨', power: 50, torque: 60, accel: 0.28 },
  { id: 'turbo', name: 'Turbo Upgrade', cost: 'R$ 8.000', icon: '⚡', power: 180, torque: 200, accel: 0.7 },
  { id: 'intercooler', name: 'Intercooler HD', cost: 'R$ 3.000', icon: '❄️', power: 40, torque: 50, accel: 0.22 },
  { id: 'ecu', name: 'Reprogramação ECU', cost: 'R$ 1.500', icon: '💻', power: 80, torque: 100, accel: 0.38 },
  { id: 'fuel', name: 'Sistema Combustível', cost: 'R$ 4.000', icon: '⛽', power: 25, torque: 30, accel: 0.12 },
  { id: 'suspension', name: 'Suspensão Esportiva', cost: 'R$ 2.200', icon: '🔩', power: 0, torque: 0, accel: 0.18 },
  { id: 'tires', name: 'Pneus Semi-Slick', cost: 'R$ 3.500', icon: '🛞', power: 0, torque: 0, accel: 0.28 },
  { id: 'brakes', name: 'Freios Alta Performance', cost: 'R$ 2.800', icon: '🛑', power: 0, torque: 0, accel: 0.15 },
  { id: 'clutch', name: 'Embreagem Reforçada', cost: 'R$ 1.800', icon: '⚙️', power: 0, torque: 0, accel: 0.13 },
  { id: 'lightweight', name: 'Alívio de Peso', cost: 'R$ 4.500', icon: '⚖️', power: 30, torque: 0, accel: 0.32 },
  { id: 'aerodynamics', name: 'Kit Aerodinâmico', cost: 'R$ 3.200', icon: '🌊', power: 18, torque: 0, accel: 0.19 }
];

export default function SimulationScreen() {
  const [selectedStage, setSelectedStage] = useState(0);
  const [selectedUpgrades, setSelectedUpgrades] = useState({});
  const [buildName, setBuildName] = useState('');

  const baseCar = {
    brand: 'Nissan',
    model: 'GT-R',
    power: 565,
    torque: 637,
    acceleration: 2.7,
    icon: '🏎️'
  };

  const stageBonuses = [
    { power: 0, torque: 0, accel: 0 },      // Stock
    { power: 50, torque: 80, accel: 0.3 },  // Stage 1
    { power: 120, torque: 160, accel: 0.7 }, // Stage 2
    { power: 200, torque: 250, accel: 1.2 }  // Stage 3
  ];

  const calculatePerformance = () => {
    let powerBonus = 0;
    let torqueBonus = 0;
    let accelImprovement = 0;

    // Stage bonus
    const stageBonus = stageBonuses[selectedStage];
    powerBonus += stageBonus.power;
    torqueBonus += stageBonus.torque;
    accelImprovement += stageBonus.accel;

    // Individual upgrades
    upgradeOptions.forEach(upgrade => {
      if (selectedUpgrades[upgrade.id]) {
        powerBonus += upgrade.power;
        torqueBonus += upgrade.torque;
        accelImprovement += upgrade.accel;
      }
    });

    return {
      power: Math.round(baseCar.power + powerBonus),
      torque: Math.round(baseCar.torque + torqueBonus),
      acceleration: Math.max(0.5, baseCar.acceleration - accelImprovement).toFixed(1)
    };
  };

  const currentPerformance = calculatePerformance();
  const powerGain = currentPerformance.power - baseCar.power;
  const torqueGain = currentPerformance.torque - baseCar.torque;
  const accelGain = (baseCar.acceleration - parseFloat(currentPerformance.acceleration)).toFixed(1);

  const handleUpgradeToggle = (upgradeId) => {
    setSelectedUpgrades(prev => ({
      ...prev,
      [upgradeId]: !prev[upgradeId]
    }));
  };

  const handleSaveBuild = () => {
    if (!buildName.trim()) {
      Alert.alert('Atenção', 'Por favor, digite um nome para a build!');
      return;
    }

    Alert.alert(
      'Build Salva!',
      `"${buildName}" foi salva com sucesso!\n\n` +
      `Performance: ${currentPerformance.power}cv, ${currentPerformance.torque}Nm, ${currentPerformance.acceleration}s`,
      [
        {
          text: 'OK',
          onPress: () => setBuildName('')
        }
      ]
    );
  };

  const stages = ['Stock', 'Stage 1', 'Stage 2', 'Stage 3'];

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
            <Text style={styles.title}>Simulação de Performance</Text>
            <Text style={styles.subtitle}>
              Configure upgrades e veja como afetam a performance do seu carro
            </Text>
          </View>

          {/* CAR SELECTION */}
          <View style={styles.carSelection}>
            <View style={styles.selectedCar}>
              <Text style={styles.carIcon}>{baseCar.icon}</Text>
              <View style={styles.carInfo}>
                <Text style={styles.carName}>
                  {baseCar.brand} {baseCar.model}
                </Text>
                <Text style={styles.carSubtext}>Configuração atual</Text>
              </View>
            </View>
          </View>

          {/* STAGE SELECTION */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Estágio de Preparação</Text>
            <View style={styles.stageButtons}>
              {stages.map((stage, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.stageButton,
                    selectedStage === index && styles.stageButtonActive
                  ]}
                  onPress={() => setSelectedStage(index)}
                >
                  <Text style={[
                    styles.stageButtonText,
                    selectedStage === index && styles.stageButtonTextActive
                  ]}>
                    {stage}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* PERFORMANCE COMPARISON */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Performance Resultante</Text>
            
            <View style={styles.performanceComparison}>
              {/* ORIGINAL */}
              <View style={styles.performanceColumn}>
                <Text style={styles.performanceLabel}>Original</Text>
                
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>{baseCar.power}</Text>
                  <Text style={styles.statLabel}>CV</Text>
                </View>
                
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>{baseCar.torque}</Text>
                  <Text style={styles.statLabel}>Nm</Text>
                </View>
                
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>{baseCar.acceleration}</Text>
                  <Text style={styles.statLabel}>0-100s</Text>
                </View>
              </View>

              {/* ARROW */}
              <Text style={styles.arrow}>→</Text>

              {/* MODIFIED */}
              <View style={styles.performanceColumn}>
                <Text style={styles.performanceLabel}>Modificado</Text>
                
                <View style={[styles.statCard, styles.statCardModified]}>
                  <Text style={styles.statValue}>{currentPerformance.power}</Text>
                  <Text style={styles.statLabel}>CV</Text>
                  {powerGain > 0 && (
                    <View style={styles.statGain}>
                      <Text style={styles.statGainText}>+{powerGain}</Text>
                    </View>
                  )}
                </View>
                
                <View style={[styles.statCard, styles.statCardModified]}>
                  <Text style={styles.statValue}>{currentPerformance.torque}</Text>
                  <Text style={styles.statLabel}>Nm</Text>
                  {torqueGain > 0 && (
                    <View style={styles.statGain}>
                      <Text style={styles.statGainText}>+{torqueGain}</Text>
                    </View>
                  )}
                </View>
                
                <View style={[styles.statCard, styles.statCardModified]}>
                  <Text style={styles.statValue}>{currentPerformance.acceleration}</Text>
                  <Text style={styles.statLabel}>0-100s</Text>
                  {accelGain > 0 && (
                    <View style={styles.statGain}>
                      <Text style={styles.statGainText}>-{accelGain}s</Text>
                    </View>
                  )}
                </View>
              </View>
            </View>

            {/* PERFORMANCE CHART */}
            <View style={styles.performanceChart}>
              <Text style={styles.chartTitle}>Ganho de Performance</Text>
              
              <View style={styles.chartBar}>
                <Text style={styles.barLabel}>Potência</Text>
                <View style={styles.barContainer}>
                  <View 
                    style={[
                      styles.barFill,
                      { width: `${Math.min((powerGain / 200) * 100, 100)}%` }
                    ]}
                  />
                </View>
                <Text style={styles.barValue}>+{powerGain} CV</Text>
              </View>

              <View style={styles.chartBar}>
                <Text style={styles.barLabel}>Torque</Text>
                <View style={styles.barContainer}>
                  <View 
                    style={[
                      styles.barFill,
                      { width: `${Math.min((torqueGain / 250) * 100, 100)}%` }
                    ]}
                  />
                </View>
                <Text style={styles.barValue}>+{torqueGain} Nm</Text>
              </View>
            </View>
          </View>

          {/* UPGRADES */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upgrades Individuais</Text>
            <View style={styles.upgradeGrid}>
              {upgradeOptions.map(upgrade => (
                <TouchableOpacity
                  key={upgrade.id}
                  style={[
                    styles.upgradeCard,
                    selectedUpgrades[upgrade.id] && styles.upgradeCardSelected
                  ]}
                  onPress={() => handleUpgradeToggle(upgrade.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.upgradeIcon}>
                    <Text style={styles.upgradeIconText}>{upgrade.icon}</Text>
                  </View>
                  
                  <View style={styles.upgradeInfo}>
                    <Text style={styles.upgradeName} numberOfLines={1}>
                      {upgrade.name}
                    </Text>
                    <Text style={styles.upgradeCost}>{upgrade.cost}</Text>
                  </View>
                  
                  <View style={styles.upgradeCheckbox}>
                    <Text style={styles.upgradeCheckboxText}>
                      {selectedUpgrades[upgrade.id] ? '✓' : '□'}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* SAVE & SHARE */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Salvar Build</Text>
            
            <View style={styles.saveForm}>
              <TextInput
                style={styles.buildNameInput}
                placeholder="Nome da build..."
                placeholderTextColor="#888"
                value={buildName}
                onChangeText={setBuildName}
              />
              
              <TouchableOpacity 
                style={styles.saveButton}
                onPress={handleSaveBuild}
              >
                <Text style={styles.saveButtonText}>💾 Salvar Build</Text>
              </TouchableOpacity>
            </View>
          </View>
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
    paddingTop: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ff0000',
    marginBottom: 10,
    textAlign: 'center',
    textShadowColor: 'rgba(255, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  subtitle: {
    fontSize: 13,
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 10,
  },
  
  // CAR SELECTION
  carSelection: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 0, 0, 0.2)',
  },
  selectedCar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  carIcon: {
    fontSize: 50,
  },
  carInfo: {
    flex: 1,
  },
  carName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ff0000',
    marginBottom: 5,
  },
  carSubtext: {
    fontSize: 13,
    color: '#cccccc',
  },
  
  // SECTIONS
  section: {
    marginHorizontal: 20,
    marginBottom: 25,
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ff0000',
    marginBottom: 15,
    textShadowColor: 'rgba(255, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  
  // STAGE BUTTONS
  stageButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  stageButton: {
    flex: 1,
    minWidth: width / 2.5,
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    alignItems: 'center',
  },
  stageButtonActive: {
    backgroundColor: '#ff0000',
    borderColor: '#ff0000',
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  stageButtonText: {
    color: '#cccccc',
    fontWeight: '600',
    fontSize: 13,
    textTransform: 'uppercase',
  },
  stageButtonTextActive: {
    color: '#ffffff',
  },
  
  // PERFORMANCE COMPARISON
  performanceComparison: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  performanceColumn: {
    flex: 1,
  },
  performanceLabel: {
    textAlign: 'center',
    marginBottom: 15,
    fontSize: 14,
    color: '#ff0000',
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  arrow: {
    fontSize: 24,
    color: '#ff0000',
    marginHorizontal: 10,
  },
  statCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    position: 'relative',
  },
  statCardModified: {
    borderColor: '#ff0000',
    backgroundColor: 'rgba(255, 0, 0, 0.1)',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 3,
  },
  statLabel: {
    fontSize: 11,
    color: '#cccccc',
    textTransform: 'uppercase',
  },
  statGain: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: '#ff0000',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 12,
  },
  statGainText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
  },
  
  // PERFORMANCE CHART
  performanceChart: {
    marginTop: 10,
  },
  chartTitle: {
    textAlign: 'center',
    marginBottom: 15,
    color: '#ff0000',
    fontSize: 14,
    fontWeight: '700',
  },
  chartBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  barLabel: {
    width: 70,
    fontSize: 12,
    color: '#cccccc',
    fontWeight: '600',
  },
  barContainer: {
    flex: 1,
    height: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  barFill: {
    height: '100%',
    backgroundColor: '#ff0000',
    borderRadius: 10,
  },
  barValue: {
    width: 70,
    textAlign: 'right',
    fontWeight: '700',
    color: '#ff0000',
    fontSize: 11,
  },
  
  // UPGRADES
  upgradeGrid: {
    gap: 12,
  },
  upgradeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    gap: 12,
  },
  upgradeCardSelected: {
    backgroundColor: 'rgba(255, 0, 0, 0.2)',
    borderColor: '#ff0000',
  },
  upgradeIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#ff0000',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  upgradeIconText: {
    fontSize: 20,
  },
  upgradeInfo: {
    flex: 1,
  },
  upgradeName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 3,
  },
  upgradeCost: {
    fontSize: 11,
    color: '#ff0000',
    fontWeight: '600',
  },
  upgradeCheckbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#ff0000',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  upgradeCheckboxText: {
    fontSize: 16,
    color: '#ff0000',
    fontWeight: 'bold',
  },
  
  // SAVE FORM
  saveForm: {
    gap: 12,
  },
  buildNameInput: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 15,
    color: '#ffffff',
    fontSize: 15,
  },
  saveButton: {
    backgroundColor: '#ff0000',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
});