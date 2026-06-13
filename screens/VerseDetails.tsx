import { StyleSheet, FlatList, ScrollView, Text, View, TouchableOpacity } from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import { RouteProp, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { Card, Icon, Button } from '@rneui/themed';
import { FontAwesome } from '@expo/vector-icons';


interface Verse {
  ID: string;
  Chapter: number;
  Verse: number;
  Shloka: string;
  Transliteration: string;
  HinMeaning: string;
  EngMeaning: string;
  WordMeaning: string;
}

type ParamList = {
    VerseDetails: {verse: Verse};
}


export default function VerseDetails() {

    const route = useRoute<RouteProp<ParamList, 'VerseDetails'>>();
    const { verse } = route.params;

    if (!route.params.verse) {
        return (
            <View>
                <Text>Verse not found.</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <View>
                <Text style={styles.title}>Chapter {verse.Chapter}, Verse {verse.Verse}</Text>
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
            </View>
        </ScrollView>
    )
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
