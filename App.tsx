import React, { useState } from 'react';
import { View, Text, ImageBackground, TouchableOpacity, ScrollView, Image, StyleSheet } from 'react-native';

const DetailDestinationScreen = () => {
  const [quantity, setQuantity] = useState(1);
  const price = 5000;
  const total = price * quantity;

  return (
    <View style={styles.container}>
      {/* Gambar Header */}
      <ImageBackground
        source={require('./assets/image/lb.jpg')}
        style={styles.headerImage}
        imageStyle={styles.headerImageStyle}
      >
        {/* Tombol dan Cuaca */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backButton}>
            <Text style={{ fontSize: 16 }}>←</Text>
          </TouchableOpacity>

          <View style={styles.weather}>
            <Text style={{ color: '#fff' }}>☀️ 24°C</Text>
          </View>
        </View>

        {/* Konten Teks di Dalam Gambar */}
        <View style={styles.overlay} />

        <View style={styles.headerTextContainer}>
          <View style={styles.headerRating}>
            <Text style={styles.star}>⭐</Text>
            <Text style={styles.ratingText}>5.0</Text>
          </View>

          <Text style={styles.headerTitle}>Labuan Bajo</Text>
          <Text style={styles.headerDesc}>
            Surga tersembunyi di Indonesia Timur yang terkenal dengan keindahan alam dan lautnya.
          </Text>
        </View>
      </ImageBackground>

      {/* Konten Scroll */}
      <ScrollView style={styles.scroll}>
        <Text style={styles.desc}>🇮🇩 Indonesia</Text>
     <Text style={[styles.desc, { fontWeight: 'bold' }]}>
  Discover the Beauty of Labuan Bajo</Text>
        <View style={styles.reviewCard}>
        
          <Text style={styles.reviewAuthor}>By FAISHAL</Text>
          <Text style={styles.reviewText}>INDAH BANGET WOIIIII</Text>

          <TouchableOpacity style={styles.viewAllBtn}>
            <Text>View All</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.recommendTitle}>Rekomendasi Labuan Bajo</Text>
        <View style={styles.recommendCard}>
          <Image
            source={require('./assets/image/luxury.jpg')}
            style={styles.recommendImage}
          />
          <View style={{ padding: 10, flex: 1 }}>
            <Text style={styles.recommendName}>Luxury Private Trip</Text>
            <Text style={styles.recommendDesc}>
              Complimentary pick-up from Labuan Bajo Airport.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer Harga */}
      <View style={styles.footer}>
        <View style={styles.counter}>
          <TouchableOpacity
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
            style={styles.counterBtn}
          >
            <Text style={styles.counterText}>–</Text>
          </TouchableOpacity>

          <Text style={styles.counterValue}>{quantity}</Text>

          <TouchableOpacity
            onPress={() => setQuantity(quantity + 1)}
            style={styles.counterBtn}
          >
            <Text style={styles.counterText}>+</Text>
          </TouchableOpacity>
        </View>

        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{ color: '#ccc', fontSize: 12 }}>Total Amount</Text>
          <Text style={styles.totalText}>${total.toLocaleString()}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.bookBtn}>
        <Text style={styles.bookText}>Book Now</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DetailDestinationScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F8F8' },
  headerImage: {
    height: 350,
    justifyContent: 'space-between',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  headerImageStyle: {
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    padding: 8,
    borderRadius: 20,
  },
  weather: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 8,
  },

  // overlay gradient biar teks jelas
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  // teks dan rating di gambar
  headerTextContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  headerRating: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 15,
    alignSelf: 'flex-start',
    marginBottom: 5,
  },
  star: { color: '#FFD700', fontSize: 16 },
  ratingText: { color: '#fff', marginLeft: 5, fontWeight: '600' },
  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  headerDesc: {
    color: '#eee',
    fontSize: 14,
    marginTop: 5,
    lineHeight: 20,
  },

  scroll: { padding: 20 },
  desc: { marginTop: 10, color: '#555', lineHeight: 20 },
  reviewCard: {
    marginTop: 25,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
  },
  reviewTitle: { fontWeight: 'bold', fontSize: 18 },
  reviewAuthor: { fontSize: 12, color: '#777', marginTop: 10 },
  reviewText: { marginTop: 5, color: '#444' },
  viewAllBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#f5f5f5',
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginTop: 10,
  },
  recommendTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 25 },
  recommendCard: {
    backgroundColor: '#fff',
    marginTop: 10,
    borderRadius: 15,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  recommendImage: { width: 120, height: 100 },
  recommendName: { fontWeight: 'bold' },
  recommendDesc: { fontSize: 12, color: '#777', marginTop: 5 },

  footer: {
    backgroundColor: '#1E2A47',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
  counter: { flexDirection: 'row', alignItems: 'center' },
  counterBtn: {
    backgroundColor: '#F85F35',
    borderRadius: 20,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: { color: '#fff', fontSize: 18 },
  counterValue: { color: '#fff', marginHorizontal: 15, fontSize: 18 },
  totalText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  bookBtn: {
    backgroundColor: '#F85F35',
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  bookText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
