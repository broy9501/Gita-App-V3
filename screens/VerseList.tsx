import { StatusBar } from 'expo-status-bar';
import { StyleSheet, FlatList, ScrollView, Text, View, TouchableOpacity } from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import { useNavigation, NavigationProp  } from '@react-navigation/native';
import React,  { useEffect, useState } from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import getVerseList from '../assets/Bhagwad_Gita.json';

const Tabs = createMaterialTopTabNavigator();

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

const chapters: any[][] = [];

  getVerseList.forEach((item: Verse) => {
    if (!chapters[item.Chapter]){
      chapters[item.Chapter] = [];
    }
    chapters[item.Chapter].push(item);
  });

  export type RootStackParamList = {
      VerseList: undefined;
      VerseDetails: {
        verse: Verse;
      };
    };
  
  const ViewVerseList = ({ data }: { data: Verse[] }) => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();  

    return (
      <View style={{ flex: 1, backgroundColor: 'red'  }}>
        <FlatList 
          data={data}
          keyExtractor={(item) => item.ID}
          renderItem={({ item}) => (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('VerseDetails', {
                  verse: item,
                })
              }
            ><Text style={styles.VerseNum}>Verse {item.Verse}</Text></TouchableOpacity>
          )}
        />
      </View>
    )
  }

export default function VerseList() {
  // const [verses, setVerses] = useState<Verse[]>([]);
  
  // useEffect(() => {
  //   setVerses(getVerseList as Verse[]);
  // }, []);

  return (
      <View style={styles.container}>
        <Tabs.Navigator
          screenOptions={{
            tabBarScrollEnabled: true,
            tabBarLabelStyle: { fontSize: 12, color: '#fff', fontWeight: 'bold', textTransform: 'uppercase', elevation: 0, shadowOpacity: 0, marginTop: 10, width: 150 },
            tabBarItemStyle: { width: 'auto', paddingHorizontal: 16, marginTop: 60 },
            tabBarStyle: { backgroundColor: '#000' },
            tabBarIndicatorStyle: { backgroundColor: 'white' },
          }}
        >
          {Object.keys(chapters).map((chapter) => (
            <Tabs.Screen 
              key={chapter}
              name={`Chapter ${chapter}`}
              children={() => 
                <ViewVerseList data={chapters[chapter as keyof typeof chapters] as Verse[]} />
              }
            />
          ))}
      </Tabs.Navigator>                
        
        
        {/* {Object.keys(getVerseList as Verse[]).map((verse, index) => (
          <Text key={index}>{(getVerseList as Verse[])[index].Verse}</Text>
        ))} */}

      <StatusBar style="auto" />
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  VerseNum: {
    padding: 15,
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  }
});
