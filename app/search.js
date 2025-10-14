import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  Dimensions,
  Modal
} from 'react-native';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const blogPosts = [
  {
    id: 1,
    title: 'Golf R MK8: A Nova Era do Hot Hatch Alemão',
    category: 'Lançamentos',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
    excerpt: 'Volkswagen apresenta a nova geração do Golf R com 320cv e tecnologia de ponta...',
    content: 'O novo Golf R MK8 chega ao mercado com um motor 2.0 TSI de 320cv e 420Nm de torque, capaz de acelerar de 0 a 100 km/h em apenas 4,7 segundos.',
    date: '2025-10-08',
    author: 'TurboX Team',
    readTime: '5 min'
  },
  {
    id: 2,
    title: 'Como Preparar seu Carro para Track Day',
    category: 'Preparação',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800',
    excerpt: 'Dicas essenciais para levar seu carro à pista com segurança e performance...',
    content: 'Preparar um carro para track day requer atenção especial aos freios, pneus, fluidos e suspensão. Veja nossa lista completa de verificações.',
    date: '2025-10-07',
    author: 'Pedro Oliveira',
    readTime: '8 min'
  },
  {
    id: 3,
    title: 'Turbinando o Motor: Guia Completo',
    category: 'Tuning',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800',
    excerpt: 'Tudo que você precisa saber sobre turboalimentação e como extrair mais potência...',
    content: 'A instalação de um turbo pode aumentar significativamente a potência do motor, mas requer cuidados com preparação interna e gerenciamento eletrônico.',
    date: '2025-10-06',
    author: 'Marcos Silva',
    readTime: '12 min'
  },
  {
    id: 4,
    title: 'BMW M3 vs Mercedes AMG C63: O Duelo',
    category: 'Comparativos',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
    excerpt: 'Duas lendas alemãs frente a frente. Qual é o melhor sedan esportivo?',
    content: 'Comparamos os dois sedãs esportivos mais desejados do mercado premium. Performance, luxo e emoção em cada detalhe.',
    date: '2025-10-05',
    author: 'TurboX Team',
    readTime: '10 min'
  },
  {
    id: 5,
    title: 'Aerodinâmica: Como Melhorar a Performance',
    category: 'Técnico',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
    excerpt: 'Entenda como modificações aerodinâmicas podem transformar seu carro...',
    content: 'Splitters, difusores e spoilers não são apenas estéticos. Descubra como melhorar a aderência e velocidade com aerodinâmica.',
    date: '2025-10-04',
    author: 'Carlos Mendes',
    readTime: '7 min'
  },
  {
    id: 6,
    title: 'Os Melhores Pneus para Performance 2025',
    category: 'Reviews',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    excerpt: 'Testamos os principais pneus de alta performance do mercado...',
    content: 'Michelin Pilot Sport 5, Pirelli P Zero e Continental ExtremeContact Sport 02 foram testados em diversas condições.',
    date: '2025-10-03',
    author: 'Rafael Costa',
    readTime: '6 min'
  }
];

export default function BlogScreen() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'Lançamentos', 'Preparação', 'Tuning', 'Comparativos', 'Técnico', 'Reviews'];

  const filteredPosts = selectedCategory === 'Todos' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const handlePostClick = (post) => {
    setSelectedPost(post);
  };

  const handleBackToBlog = () => {
    setSelectedPost(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0a0a0a', '#1a0505', '#0a0a0a']}
        style={styles.gradient}
      >
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Blog TurboX</Text>
            <Text style={styles.subtitle}>
              Notícias, preparações e tudo sobre o mundo automotivo de alta performance
            </Text>
          </View>

          {/* CATEGORIES */}
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesContainer}
            contentContainerStyle={styles.categories}
          >
            {categories.map(cat => (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[
                  styles.categoryBtn,
                  selectedCategory === cat && styles.categoryBtnActive
                ]}
              >
                <Text style={[
                  styles.categoryBtnText,
                  selectedCategory === cat && styles.categoryBtnTextActive
                ]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* POSTS GRID */}
          <View style={styles.postsGrid}>
            {filteredPosts.map(post => (
              <TouchableOpacity 
                key={post.id} 
                style={styles.postCard}
                onPress={() => handlePostClick(post)}
                activeOpacity={0.9}
              >
                <View style={styles.postImageContainer}>
                  <Image 
                    source={{ uri: post.image }} 
                    style={styles.postImage}
                    resizeMode="cover"
                  />
                  <View style={styles.postCategoryBadge}>
                    <Text style={styles.postCategoryText}>{post.category}</Text>
                  </View>
                </View>
                
                <View style={styles.postContent}>
                  <Text style={styles.postTitle} numberOfLines={2}>
                    {post.title}
                  </Text>
                  <Text style={styles.postExcerpt} numberOfLines={3}>
                    {post.excerpt}
                  </Text>
                  
                  <View style={styles.postMeta}>
                    <Text style={styles.postMetaText}>{formatDate(post.date)}</Text>
                    <Text style={styles.postMetaText}>•</Text>
                    <Text style={styles.postMetaText}>{post.readTime}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* MODAL ARTIGO */}
        <Modal
          visible={selectedPost !== null}
          animationType="slide"
          onRequestClose={handleBackToBlog}
        >
          {selectedPost && (
            <LinearGradient
              colors={['#0a0a0a', '#1a0505', '#0a0a0a']}
              style={styles.modalContainer}
            >
              <ScrollView 
                style={styles.articleScrollView}
                showsVerticalScrollIndicator={false}
              >
                <TouchableOpacity 
                  style={styles.backButton}
                  onPress={handleBackToBlog}
                >
                  <Text style={styles.backButtonText}>← Voltar ao Blog</Text>
                </TouchableOpacity>

                <View style={styles.article}>
                  <View style={styles.articleHeader}>
                    <View style={styles.articleCategoryBadge}>
                      <Text style={styles.articleCategoryText}>
                        {selectedPost.category}
                      </Text>
                    </View>
                    
                    <Text style={styles.articleTitle}>{selectedPost.title}</Text>
                    
                    <View style={styles.articleMeta}>
                      <Text style={styles.articleMetaText}>Por {selectedPost.author}</Text>
                      <Text style={styles.articleMetaText}>•</Text>
                      <Text style={styles.articleMetaText}>{formatDate(selectedPost.date)}</Text>
                      <Text style={styles.articleMetaText}>•</Text>
                      <Text style={styles.articleMetaText}>{selectedPost.readTime} de leitura</Text>
                    </View>
                  </View>

                  <Image 
                    source={{ uri: selectedPost.image }} 
                    style={styles.articleImage}
                    resizeMode="cover"
                  />

                  <View style={styles.articleContent}>
                    <Text style={styles.articleExcerpt}>{selectedPost.excerpt}</Text>
                    <Text style={styles.articleText}>{selectedPost.content}</Text>
                    
                    <Text style={styles.articleSubtitle}>Conclusão</Text>
                    <Text style={styles.articleText}>
                      Este é um exemplo de artigo do blog TurboX. Em uma implementação completa, 
                      este conteúdo viria de um CMS ou banco de dados com texto completo formatado.
                    </Text>
                  </View>
                </View>
              </ScrollView>
            </LinearGradient>
          )}
        </Modal>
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
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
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
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  
  // CATEGORIES
  categoriesContainer: {
    marginBottom: 30,
  },
  categories: {
    paddingHorizontal: 20,
    gap: 10,
  },
  categoryBtn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 2,
    borderColor: 'rgba(255, 0, 0, 0.3)',
    borderRadius: 25,
    marginRight: 10,
  },
  categoryBtnActive: {
    backgroundColor: '#ff0000',
    borderColor: '#ff0000',
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
  },
  categoryBtnText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  categoryBtnTextActive: {
    color: '#ffffff',
  },
  
  // POSTS GRID
  postsGrid: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    gap: 25,
  },
  postCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 2,
    borderColor: 'rgba(255, 0, 0, 0.2)',
    borderRadius: 20,
    overflow: 'hidden',
  },
  postImageContainer: {
    position: 'relative',
    height: 200,
  },
  postImage: {
    width: '100%',
    height: '100%',
  },
  postCategoryBadge: {
    position: 'absolute',
    top: 15,
    right: 15,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 0, 0, 0.9)',
    borderRadius: 20,
  },
  postCategoryText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  postContent: {
    padding: 20,
  },
  postTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 10,
    lineHeight: 24,
  },
  postExcerpt: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 20,
    marginBottom: 15,
  },
  postMeta: {
    flexDirection: 'row',
    gap: 8,
  },
  postMetaText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  
  // MODAL ARTIGO
  modalContainer: {
    flex: 1,
  },
  articleScrollView: {
    flex: 1,
  },
  backButton: {
    margin: 20,
    marginTop: 50,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  article: {
    marginHorizontal: 20,
    marginBottom: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 2,
    borderColor: 'rgba(255, 0, 0, 0.3)',
    borderRadius: 20,
    padding: 25,
  },
  articleHeader: {
    marginBottom: 20,
  },
  articleCategoryBadge: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255, 0, 0, 0.9)',
    borderRadius: 20,
    marginBottom: 15,
  },
  articleCategoryText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  articleTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#ff3333',
    marginBottom: 15,
    lineHeight: 32,
  },
  articleMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  articleMetaText: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  articleImage: {
    width: '100%',
    height: 250,
    borderRadius: 15,
    marginBottom: 20,
  },
  articleContent: {
    gap: 15,
  },
  articleExcerpt: {
    fontSize: 17,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.95)',
    lineHeight: 26,
  },
  articleText: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 24,
  },
  articleSubtitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ff3333',
    marginTop: 20,
  },
});
