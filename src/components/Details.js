import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useApp } from '../context/AppContext';

const { width: screenWidth } = Dimensions.get('window');

const Details = ({ route, navigation }) => {
  const { dishId } = route.params;
  const { state, actions } = useApp();
  const { currentDish, loading, error } = state;

  useEffect(() => {
    actions.fetchDishById(dishId);
    
    // Cleanup when component unmounts
    return () => {
      actions.clearCurrentDish();
    };
  }, [dishId]);

  if (loading || !currentDish) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text style={styles.loadingText}>Loading dish details...</Text>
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
            actions.fetchDishById(dishId);
          }}
        >
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const dish = currentDish;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ 
            uri: dish.image || 'https://via.placeholder.com/400x250/FF6B35/FFFFFF?text=Food'
          }}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={styles.imageOverlay}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Header Info */}
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.dishName}>{dish.name}</Text>
            <Text style={styles.categoryName}>{dish.category.name}</Text>
          </View>
          
          {/* Main Tags */}
          <View style={styles.mainTags}>
            <View style={[styles.typeTag, dish.type === 'VEG' ? styles.vegTag : styles.nonVegTag]}>
              <Text style={[styles.typeTagText, dish.type === 'VEG' ? styles.vegTagText : styles.nonVegTagText]}>
                {dish.type}
              </Text>
            </View>
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{dish.description}</Text>
        </View>

        {/* Properties */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Details</Text>
          <View style={styles.propertiesGrid}>
            <View style={styles.propertyCard}>
              <Text style={styles.propertyLabel}>Meal Type</Text>
              <Text style={styles.propertyValue}>{dish.mealType}</Text>
            </View>
            <View style={styles.propertyCard}>
              <Text style={styles.propertyLabel}>Dish Type</Text>
              <Text style={styles.propertyValue}>{dish.dishType}</Text>
            </View>
          </View>
        </View>

        {/* Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Features</Text>
          <View style={styles.featuresContainer}>
            {dish.forChefit && (
              <View style={styles.featureTag}>
                <Text style={styles.featureText}>👨‍🍳 Chef Recommended</Text>
              </View>
            )}
            {dish.forParty && (
              <View style={styles.featureTag}>
                <Text style={styles.featureText}>🎉 Perfect for Parties</Text>
              </View>
            )}
            {dish.category.isRecommendedForMealSuggestion && (
              <View style={styles.featureTag}>
                <Text style={styles.featureText}>⭐ Meal Suggestion</Text>
              </View>
            )}
          </View>
        </View>

        {/* Category Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Category</Text>
          <View style={styles.categoryCard}>
            <Image
              source={{ uri: dish.category.image }}
              style={styles.categoryImage}
            />
            <View style={styles.categoryInfo}>
              <Text style={styles.categoryCardName}>{dish.category.name}</Text>
              <Text style={styles.categoryDescription}>
                Explore more dishes from this category
              </Text>
              <TouchableOpacity
                style={styles.exploreCategoryButton}
                onPress={() => {
                  actions.filterByCategory(dish.category.id);
                  navigation.navigate('List');
                }}
              >
                <Text style={styles.exploreCategoryText}>Explore Category</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Additional Info */}
        {(dish.nameHi || dish.nameBn) && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Other Names</Text>
            {dish.nameHi && (
              <Text style={styles.alternateName}>Hindi: {dish.nameHi}</Text>
            )}
            {dish.nameBn && (
              <Text style={styles.alternateName}>Bengali: {dish.nameBn}</Text>
            )}
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => {
              // In a real app, this could be "Add to Favorites", "Order Now", etc.
              navigation.navigate('List');
            }}
          >
            <Text style={styles.primaryButtonText}>View Similar Dishes</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.secondaryButtonText}>Back to Home</Text>
          </TouchableOpacity>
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
  imageContainer: {
    position: 'relative',
    height: 250,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  backButton: {
    margin: 20,
    marginTop: 40,
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 20,
    color: '#333333',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    paddingTop: 24,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  titleContainer: {
    marginBottom: 12,
  },
  dishName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  categoryName: {
    fontSize: 16,
    color: '#FF6B35',
    fontWeight: '600',
  },
  mainTags: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeTag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  vegTag: {
    backgroundColor: '#E8F5E8',
  },
  nonVegTag: {
    backgroundColor: '#FFE8E8',
  },
  typeTagText: {
    fontSize: 14,
    fontWeight: '600',
  },
  vegTagText: {
    color: '#2E7D32',
  },
  nonVegTagText: {
    color: '#C62828',
  },
  section: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
  },
  propertiesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  propertyCard: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginRight: 8,
    alignItems: 'center',
  },
  propertyLabel: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 4,
    textAlign: 'center',
  },
  propertyValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    textAlign: 'center',
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  featureTag: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#F57C00',
    fontWeight: '500',
  },
  categoryCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  categoryImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryCardName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  exploreCategoryButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  exploreCategoryText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  alternateName: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  actionSection: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  primaryButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#F8F9FA',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 16,
    color: '#666666',
    fontWeight: '600',
  },
});

export default Details;
