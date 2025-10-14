import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  TextInput,
  Image,
  Dimensions,
  Alert
} from 'react-native';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const carsDatabase = [
  {
    id: 1,
    brand: 'Nissan',
    model: 'GT-R',
    year: 2023,
    icon: '🏎️',
    power: 565,
    torque: 637,
    acceleration: 2.7,
    price: 850000,
    category: 'supercar',
    engine: '3.8L V6 Twin-Turbo',
    drivetrain: 'AWD',
    transmission: 'DCT',
    topSpeed: 315,
  },
  {
    id: 2,
    brand: 'Toyota',
    model: 'Supra',
    year: 2023,
    icon: '🏎️',
    power: 382,
    torque: 500,
    acceleration: 4.1,
    price: 450000,
    category: 'esportivo',
    engine: '3.0L I6 Turbo',
    drivetrain: 'RWD',
    transmission: 'Automático',
    topSpeed: 280,
  },
  {
    id: 3,
    brand: 'Subaru',
    model: 'WRX STI',
    year: 2022,
    icon: '🏎️',
    power: 310,
    torque: 393,
    acceleration: 5.2,
    price: 280000,
    category: 'esportivo',
    engine: '2.5L Boxer Turbo',
    drivetrain: 'AWD',
    transmission: 'Manual',
    topSpeed: 250,
  },
  {
    id: 4,
    brand: 'Honda',
    model: 'Civic Type R',
    year: 2023,
    icon: '🏎️',
    power: 315,
    torque: 420,
    acceleration: 5.0,
    price: 320000,
    category: 'esportivo',
    engine: '2.0L I4 Turbo',
    drivetrain: 'FWD',
    transmission: 'Manual',
    topSpeed: 270,
  },
  {
    id: 5,
    brand: 'BMW',
    model: 'M3 Competition',
    year: 2023,
    icon: '🏎️',
    power: 510,
    torque: 650,
    acceleration: 3.8,
    price: 650000,
    category: 'supercar',
    engine: '3.0L I6 Twin-Turbo',
    drivetrain: 'RWD',
    transmission: 'Automático',
    topSpeed: 290,
  },
  {
    id: 6,
    brand: 'Audi',
    model: 'RS6 Avant',
    year: 2023,
    icon: '🚗',
    power: 600,
    torque: 800,
    acceleration: 3.6,
    price: 750000,
    category: 'supercar',
    engine: '4.0L V8 Twin-Turbo',
    drivetrain: 'AWD',
    transmission: 'Automático',
    topSpeed: 305,
  },
  {
    id: 7,
    brand: 'Mercedes-AMG',
    model: 'A45 S',
    year: 2023,
    icon: '🏎️',
    power: 421,
    torque: 500,
    acceleration: 3.9,
    price: 480000,
    category: 'esportivo',
    engine: '2.0L I4 Turbo',
    drivetrain: 'AWD',
    transmission: 'DCT',
    topSpeed: 270,
  },
  {
    id: 8,
    brand: 'Porsche',
    model: '911 Turbo S',
    year: 2023,
    icon: '🏎️',
    power: 650,
    torque: 800,
    acceleration: 2.6,
    price: 1200000,
    category: 'supercar',
    engine: '3.8L Flat-6 Twin-Turbo',
    drivetrain: 'AWD',
    transmission: 'PDK',
    topSpeed: 330,
  },
  {
    id: 9,
    brand: 'Volkswagen',
    model: 'Golf R',
    year: 2023,
    icon: '🚗',
    power: 320,
    torque: 420,
    acceleration: 4.7,
    price: 350000,
    category: 'esportivo',
    engine: '2.0L I4 Turbo',
    drivetrain: 'AWD',
    transmission: 'DSG',
    topSpeed: 250,
  },
  {
    id: 10,
    brand: 'Ford',
    model: 'Mustang Shelby GT500',
    year: 2023,
    icon: '🏎️',
    power: 760,
    torque: 847,
    acceleration: 3.3,
    price: 580000,
    category: 'muscle',
    engine: '5.2L V8 Supercharged',
    drivetrain: 'RWD',
    transmission: 'DCT',
    topSpeed: 290,
  },
  {
    id: 11,
    brand: 'Chevrolet',
    model: 'Camaro ZL1',
    year: 2023,
    icon: '🏎️',
    power: 650,
    torque: 881,
    acceleration: 3.5,
    price: 520000,
    category: 'muscle',
    engine: '6.2L V8 Supercharged',
    drivetrain: 'RWD',
    transmission: 'Manual',
    topSpeed: 320,
  },
  {
    id: 12,
    brand: 'McLaren',
    model: '720S',
    year: 2023,
    icon: '🏎️',
    power: 720,
    torque: 770,
    acceleration: 2.8,
    price: 1800000,
    category: 'hypercar',
    engine: '4.0L V8 Twin-Turbo',
    drivetrain: 'RWD',
    transmission: 'DCT',
    topSpeed: 341,
  },
  {
    id: 13,
    brand: 'Ferrari',
    model: 'F8 Tributo',
    year: 2023,
    icon: '🏎️',
    power: 720,
    torque: 770,
    acceleration: 2.9,
    price: 2200000,
    category: 'hypercar',
    engine: '3.9L V8 Twin-Turbo',
    drivetrain: 'RWD',
    transmission: 'DCT',
    topSpeed: 340,
  },
  {
    id: 14,
    brand: 'Hyundai',
    model: 'i30N',
    year: 2023,
    icon: '🚗',
    power: 280,
    torque: 392,
    acceleration: 6.0,
    price: 180000,
    category: 'esportivo',
    engine: '2.0L I4 Turbo',
    drivetrain: 'FWD',
    transmission: 'Manual',
    topSpeed: 250,
  },
  {
    id: 15,
    brand: 'Lamborghini',
    model: 'Huracán EVO',
    year: 2023,
    icon: '🏎️',
    power: 640,
    torque: 600,
    acceleration: 2.9,
    price: 2000000,
    category: 'hypercar',
    engine: '5.2L V10',
    drivetrain: 'AWD',
    transmission: 'DCT',
    topSpeed: 325,
  }
];

export default function CarListScreen() {
  const router = useRouter();
  const [cars] = useState(carsDatabase);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('power');

  const categories = ['esportivo', 'supercar', 'muscle', 'hypercar'];

  const filteredCars = cars.filter(car => {
    const searchMatch = !searchTerm || 
      car.model.toLowerCase().includes(searchTerm.toLowerCase()) || 
      car.brand.toLowerCase().includes(searchTerm.toLowerCase());
    
    const categoryMatch = !selectedCategory || car.category === selectedCategory;
    
    return searchMatch && categoryMatch;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'power':
        return b.power - a.power;
      case 'price':
        return a.price - b.price;
      case 'year':
        return b.year - a.year;
      case 'acceleration':
        return a.acceleration - b.acceleration;
      default:
        return b.power - a.power;
    }
  });

  const handleCarSelect = (car) => {
    Alert.alert(
      '🏎️ Carro Selecionado!',
      `${car.brand} ${car.model} (${car.year})\n\n` +
      `${car.power}cv • ${car.torque}Nm\n` +
      `0-100: ${car.acceleration}s\n\n` +
      `Deseja testar os upgrades na simulação?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: '⚙️ Ir para Simulação',
          onPress: () => router.push('/simulation')
        }
      ]
    );
  };

  const formatPrice = (price) => {
    return `R$ ${(price / 1000).toFixed(0)}k`;
  };

  const getCategoryLabel = (category) => {
    const labels = {
      'esportivo': 'Esportivo',
      'supercar': 'Supercar',
      'muscle': 'Muscle',
      'hypercar': 'Hypercar'
    };
    return labels[category] || category;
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
            <Text style={styles.title}>🏁 Garagem TurboX</Text>
            <Text style={styles.subtitle}>
              Escolha seu carro e descubra seu potencial máximo
            </Text>
            
            <View style={styles.stats}>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>{cars.length}</Text>
                <Text style={styles.statLabel}>Carros</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>{filteredCars.length}</Text>
                <Text style={styles.statLabel}>Resultados</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>4</Text>
                <Text style={styles.statLabel}>Categorias</Text>
              </View>
            </View>
          </View>

          {/* SEARCH */}
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar por marca ou modelo..."
              placeholderTextColor="#888"
              value={searchTerm}
              onChangeText={setSearchTerm}
            />
          </View>

          {/* FILTERS */}
          <View style={styles.filters}>
            <Text style={styles.filterLabel}>Categoria:</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.categoryScroll}
            >
              <TouchableOpacity
                style={[
                  styles.categoryButton,
                  !selectedCategory && styles.categoryButtonActive
                ]}
                onPress={() => setSelectedCategory('')}
              >
                <Text style={[
                  styles.categoryButtonText,
                  !selectedCategory && styles.categoryButtonTextActive
                ]}>
                  Todos
                </Text>
              </TouchableOpacity>
              
              {categories.map(category => (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.categoryButton,
                    selectedCategory === category && styles.categoryButtonActive
                  ]}
                  onPress={() => setSelectedCategory(category)}
                >
                  <Text style={[
                    styles.categoryButtonText,
                    selectedCategory === category && styles.categoryButtonTextActive
                  ]}>
                    {getCategoryLabel(category)}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.sortContainer}>
            <Text style={styles.sortLabel}>Ordenar por:</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.sortScroll}
            >
              {[
                { value: 'power', label: '⚡ Potência' },
                { value: 'acceleration', label: '🏁 0-100' },
                { value: 'price', label: '💰 Preço' },
                { value: 'year', label: '📅 Ano' }
              ].map(sort => (
                <TouchableOpacity
                  key={sort.value}
                  style={[
                    styles.sortButton,
                    sortBy === sort.value && styles.sortButtonActive
                  ]}
                  onPress={() => setSortBy(sort.value)}
                >
                  <Text style={[
                    styles.sortButtonText,
                    sortBy === sort.value && styles.sortButtonTextActive
                  ]}>
                    {sort.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* CARS GRID */}
          <View style={styles.carsContainer}>
            {filteredCars.length === 0 ? (
              <View style={styles.noResults}>
                <Text style={styles.noResultsIcon}>🔍</Text>
                <Text style={styles.noResultsTitle}>Nenhum carro encontrado</Text>
                <Text style={styles.noResultsText}>
                  Tente ajustar os filtros ou fazer uma nova busca
                </Text>
                <TouchableOpacity 
                  style={styles.clearButton}
                  onPress={() => {
                    setSearchTerm('');
                    setSelectedCategory('');
                  }}
                >
                  <Text style={styles.clearButtonText}>Limpar Filtros</Text>
                </TouchableOpacity>
              </View>
            ) : (
              filteredCars.map(car => (
                <TouchableOpacity
                  key={car.id}
                  style={styles.carCard}
                  onPress={() => handleCarSelect(car)}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={['rgba(255, 0, 0, 0.08)', 'rgba(10, 10, 10, 0.95)', 'rgba(255, 0, 0, 0.05)']}
                    style={styles.carCardGradient}
                  >
                    {/* HEADER */}
                    <View style={styles.carHeader}>
                      <View style={styles.carImageContainer}>
                        <Text style={styles.carIcon}>{car.icon}</Text>
                      </View>
                      <View style={styles.categoryBadge}>
                        <Text style={styles.categoryBadgeText}>
                          {getCategoryLabel(car.category)}
                        </Text>
                      </View>
                    </View>

                    {/* INFO */}
                    <View style={styles.carInfo}>
                      <Text style={styles.carTitle} numberOfLines={1}>
                        {car.brand} {car.model}
                      </Text>
                      <Text style={styles.carYear}>{car.year}</Text>
                      <Text style={styles.carEngine} numberOfLines={1}>
                        {car.engine}
                      </Text>
                    </View>

                    {/* SPECS */}
                    <View style={styles.carSpecs}>
                      <View style={styles.spec}>
                        <Text style={styles.specLabel}>Potência</Text>
                        <Text style={styles.specValue}>{car.power}cv</Text>
                      </View>
                      <View style={styles.spec}>
                        <Text style={styles.specLabel}>Torque</Text>
                        <Text style={styles.specValue}>{car.torque}Nm</Text>
                      </View>
                      <View style={styles.spec}>
                        <Text style={styles.specLabel}>0-100</Text>
                        <Text style={styles.specValue}>{car.acceleration}s</Text>
                      </View>
                      <View style={styles.spec}>
                        <Text style={styles.specLabel}>V.Max</Text>
                        <Text style={styles.specValue}>{car.topSpeed}km/h</Text>
                      </View>
                    </View>

                    {/* FOOTER */}
                    <View style={styles.carFooter}>
                      <Text style={styles.carPrice}>{formatPrice(car.price)}</Text>
                      <View style={styles.carAction}>
                        <Text style={styles.carActionText}>Ver Detalhes</Text>
                        <Text style={styles.arrow}>→</Text>
                      </View>
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              ))
            )}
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
    fontSize: 32,
    fontWeight: '900',
    color: '#ff0000',
    marginBottom: 10,
    textAlign: 'center',
    textShadowColor: 'rgba(255, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 25,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    gap: 15,
  },
  stat: {
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#ff0000',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 11,
    color: '#cccccc',
    textAlign: 'center',
  },
  
  // SEARCH
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 15,
    color: '#ffffff',
    fontSize: 15,
  },
  
  // FILTERS
  filters: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  filterLabel: {
    fontSize: 13,
    color: '#cccccc',
    marginBottom: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  categoryScroll: {
    flexGrow: 0,
  },
  categoryButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 25,
    marginRight: 10,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  categoryButtonActive: {
    backgroundColor: '#ff0000',
    borderColor: '#ff0000',
  },
  categoryButtonText: {
    color: '#cccccc',
    fontSize: 13,
    fontWeight: '600',
  },
  categoryButtonTextActive: {
    color: '#ffffff',
  },
  
  // SORT
  sortContainer: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sortLabel: {
    fontSize: 13,
    color: '#cccccc',
    marginBottom: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  sortScroll: {
    flexGrow: 0,
  },
  sortButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  sortButtonActive: {
    backgroundColor: 'rgba(255, 0, 0, 0.2)',
    borderColor: '#ff0000',
  },
  sortButtonText: {
    color: '#cccccc',
    fontSize: 12,
    fontWeight: '600',
  },
  sortButtonTextActive: {
    color: '#ff0000',
  },
  
  // NO RESULTS
  noResults: {
    alignItems: 'center',
    padding: 40,
    marginHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  noResultsIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  noResultsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ff0000',
    marginBottom: 10,
  },
  noResultsText: {
    fontSize: 14,
    color: '#cccccc',
    textAlign: 'center',
    marginBottom: 20,
  },
  clearButton: {
    backgroundColor: '#ff0000',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
  },
  clearButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  
  // CARS CONTAINER
  carsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    gap: 20,
  },
  
  // CAR CARD
  carCard: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 5,
  },
  carCardGradient: {
    padding: 20,
    borderWidth: 2,
    borderColor: 'rgba(255, 0, 0, 0.3)',
    borderRadius: 20,
  },
  carHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  carImageContainer: {
    width: 80,
    height: 80,
    backgroundColor: 'rgba(255, 0, 0, 0.1)',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 0, 0, 0.2)',
  },
  carIcon: {
    fontSize: 45,
  },
  categoryBadge: {
    backgroundColor: '#ff0000',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 8,
  },
  categoryBadgeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  
  // CAR INFO
  carInfo: {
    marginBottom: 15,
  },
  carTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 5,
  },
  carYear: {
    fontSize: 14,
    color: '#ff0000',
    fontWeight: '700',
    marginBottom: 5,
  },
  carEngine: {
    fontSize: 12,
    color: '#888888',
    fontStyle: 'italic',
  },
  
  // SPECS
  carSpecs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  spec: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: 'rgba(255, 0, 0, 0.1)',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 0, 0, 0.3)',
    alignItems: 'center',
  },
  specLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 5,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  specValue: {
    fontSize: 16,
    color: '#ff3333',
    fontWeight: '700',
  },
  
  // FOOTER
  carFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  carPrice: {
    fontSize: 22,
    fontWeight: '900',
    color: '#ff0000',
  },
  carAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  carActionText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
    fontWeight: '600',
  },
  arrow: {
    fontSize: 18,
    color: '#ff0000',
  },
});
