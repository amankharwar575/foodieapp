import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useApp } from '../context/AppContext';

const Home = ({ navigation }) => {
  const { state, actions } = useApp();
  const { categories, dishes, loading, error } = state;

  // Get featured dishes (first 3 dishes)
  const featuredDishes = dishes.slice(0, 3);

  const handleCategoryPress = (categoryId) => {
    actions.filterByCategory(categoryId);
    navigation.navigate('List');
  };

  const handleDishPress = (dishId) => {
    navigation.navigate('Details', { dishId });
  };

  const handleViewAllPress = () => {
    actions.resetFilters();
    navigation.navigate('List');
  };

  if (loading && dishes.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text style={styles.loadingText}>Loading delicious food...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Oops! Something went wrong</Text>
        <Text style={styles.errorSubtext}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => {
            actions.clearError();
            actions.fetchDishes();
            actions.fetchCategories();
          }}
        >
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome to</Text>
        <Text style={styles.appName}>FoodieApp</Text>
        <Text style={styles.subtitle}>Discover amazing dishes from around the world</Text>
      </View>

      {/* Categories Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryCard}
              onPress={() => handleCategoryPress(category.id)}
            >
              <Image
                source={{ uri: category.image }}
                style={styles.categoryImage}
                defaultSource={{ uri: 'https://via.placeholder.com/80x80/FF6B35/FFFFFF?text=Food' }}
              />
              <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Featured Dishes Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Dishes</Text>
          <TouchableOpacity onPress={handleViewAllPress}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>
        
        {featuredDishes.map((dish) => (
          <TouchableOpacity
            key={dish.id}
            style={styles.dishCard}
            onPress={() => handleDishPress(dish.id)}
          >
            <Image
              source={{ 
                uri: dish.image || 'https://via.placeholder.com/120x120/FF6B35/FFFFFF?text=Food'
              }}
              style={styles.dishImage}
            />
            <View style={styles.dishInfo}>
              <Text style={styles.dishName}>{dish.name}</Text>
              <Text style={styles.dishCategory}>{dish.category.name}</Text>
              <Text style={styles.dishDescription} numberOfLines={2}>
                {dish.description}
              </Text>
              <View style={styles.dishTags}>
                <View style={[styles.tag, dish.type === 'VEG' ? styles.vegTag : styles.nonVegTag]}>
                  <Text style={[styles.tagText, dish.type === 'VEG' ? styles.vegTagText : styles.nonVegTagText]}>
                    {dish.type}
                  </Text>
                </View>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>{dish.dishType}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Quick Stats */}
      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{dishes.length}</Text>
          <Text style={styles.statLabel}>Total Dishes</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{categories.length}</Text>
          <Text style={styles.statLabel}>Categories</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{dishes.filter(d => d.type === 'VEG').length}</Text>
          <Text style={styles.statLabel}>Veg Options</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 24,
  },
  errorText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF4444',
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  header: {
    padding: 24,
    paddingTop: 40,
    backgroundColor: '#FF6B35',
  },
  welcomeText: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginVertical: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  section: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
  },
  viewAllText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
  categoriesScroll: {
    marginHorizontal: -4,
  },
  categoryCard: {
    alignItems: 'center',
    marginHorizontal: 8,
    padding: 12,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    minWidth: 80,
  },
  categoryImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    color: '#333333',
    textAlign: 'center',
    fontWeight: '500',
  },
  dishCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dishImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 16,
  },
  dishInfo: {
    flex: 1,
  },
  dishName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  dishCategory: {
    fontSize: 12,
    color: '#FF6B35',
    fontWeight: '500',
    marginBottom: 4,
  },
  dishDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 18,
    marginBottom: 8,
  },
  dishTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 4,
  },
  vegTag: {
    backgroundColor: '#E8F5E8',
  },
  nonVegTag: {
    backgroundColor: '#FFE8E8',
  },
  tagText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#666666',
  },
  vegTagText: {
    color: '#2E7D32',
  },
  nonVegTagText: {
    color: '#C62828',
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  statLabel: {
    fontSize: 12,
    color: '#666666',
    marginTop: 4,
  },
});

export default Home;
