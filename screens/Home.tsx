import { StatusBar } from 'expo-status-bar';
import { StyleSheet, ImageBackground, ScrollView, Text, View } from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import { Card, Icon, Button } from '@rneui/themed';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';


export default function Home() {
  return (
    <ScrollView style={{ backgroundColor: 'transparent' }}>
      <SafeAreaView style={styles.container}>
        <ImageBackground
          source={require('../assets/ChatGPT Image Jun 9, 2026, 11_49_24 PM.png')}
          resizeMode="cover"
          style={styles.background}
        >
          <LinearGradient
            // colors={['#FDF6E3', '#FFFDF8']}
            colors={[
              'rgba(0,0,0,0.55)',
              'rgba(0,0,0,0.15)',
              'rgba(0,0,0,0.05)',
            ]}
            style={{ flex: 1 }}
          >
            <View>
              <Text style={styles.title}>Bhagavad Gita</Text>
              <Text style={styles.subTitle}>Enjoy the wisdom of the Gita!</Text>
            </View>

            <Card containerStyle={styles.card}>
              <Card.Title style={styles.cardTitle}>Verse of the Day</Card.Title>
              <Card.Divider />
              <Card.Title style={styles.cardSubTitle}>Chapter 2, Verse 47</Card.Title>
              <Text style={styles.cardText}>You have a right to perform your prescribed duties,
              but you are not entitled to the fruits of your actions.</Text>
              {/* <FontAwesome name="book" size={40} color="#517fa4" /> */}
              <Card.Divider />
              <Button
                  buttonStyle={styles.cardButton}
                  title="Read More"
                />
            </Card>


            <Card containerStyle={styles.card}>
              <Card.Title style={styles.cardTitle}><FontAwesome name="book" size={40} color='#000' /></Card.Title>
              <Card.Divider />
              <Card.Title style={styles.cardSubTitle}>Do you have a question?</Card.Title>
              {/* <FontAwesome name="book" size={40} color="#517fa4" /> */}
              <Button
                  buttonStyle={styles.cardButton}
                  title="Ask Krishna"
                />
            </Card>


            <Card containerStyle={[styles.card, { marginBottom: 30 }]}>
              <Card.Title style={styles.cardTitle}><FontAwesome name="calendar" size={40} color='#000' /></Card.Title>
              <Card.Divider />
              <Card.Title style={styles.cardSubTitle}>event 1 - date</Card.Title>
              {/* <FontAwesome name="book" size={40} color="#517fa4" /> */}
              <Button
                  buttonStyle={styles.cardButton}
                  title="View Full Calendar"
                />
            </Card>

            <StatusBar style="auto" />
          </LinearGradient>
        </ImageBackground>
        {/* </LinearGradient> */}
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    // backgroundColor: 'linear-gradient(to bottom right, #FDF6E3, #FFFDF8)',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  background:{
    flex: 1,
    minHeight: '100%'
  },
  title: {
    fontSize: 28,
    marginTop: 30,
    textAlign: 'center',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: '#fff',
  },
  subTitle:{
    fontSize: 18,
    marginTop: 20,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 30,
    color: '#fff'
  },
  card: {
    borderRadius: 24,
    // backgroundColor: '#D4AF37',
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 5,
    margin: 16,
    marginBottom: 20,
    // borderWidth: 1,
    // borderColor: '#000'
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 6,
  },
  cardSubTitle: {
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
    letterSpacing: 1,
    color: '#1A1A1A'
  },
  cardText: {
    fontSize: 14,
    marginTop: 10,
    letterSpacing: 0.5,
    textAlign: 'center',
    marginBottom: 20
  },
  cardButton: {
    backgroundColor: '#000',
    borderRadius: 14,   
    borderColor: '#000',
    borderWidth: 2,
    paddingVertical: 14,
    paddingHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },
});
