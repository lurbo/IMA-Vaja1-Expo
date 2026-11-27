import { StyleSheet, View, Pressable, Text} from 'react-native';
import { useState } from 'react';
import Home from './home.js';
import More from './more.js';
import About from './about.js';
import { Image } from 'expo-image';
//importiramo ostale 3 strani aplikacije

//glavna apk oz footer (prestavlanje strani)
export default function App() {
    const [page, setPage] = useState(1);

  return (
     
    <View style={styles.container}>
      <View style={styles.vsebina}>
      {page == 1 && <Home />} 
      {page == 2 && <More />}
      {page == 3 && <About />}    

      </View>
       <View style={styles.footer}>
        <Text style={styles.footer}>Šolski center Velenje{"\n"}Mavrica znanja z vami že 60 let</Text>
      </View>

      <View style={styles.gumbi}>

        <Pressable style={styles.gumb} onPress={() => setPage(1)}>  
          <Text style={styles.gumbText}>Home</Text>
        </Pressable>

        <Pressable style={styles.gumb} onPress={() => setPage(2)}>
          <Text style={styles.gumbText}>More</Text>
        </Pressable>

        <Pressable style={styles.gumb} onPress={() => setPage(3)}>
          <Text style={styles.gumbText}>  About </Text>
        </Pressable>

      </View>

    </View>
    );
}
  /*tule nastavis stil raznih textovi ipd*/
const styles = StyleSheet.create({ 

  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    margin: 50,
    },

    gumbi: {
      flexDirection: 'row',
    },

    vsebina: {
      flex: 1,
    },
    
     footer: {
    paddingTop: "10%",
    fontSize: 14,
  },

  gumb: {
    width: 70,
    height: 30,
    backgroundColor: '#B0B0B0',
    justifyContent: 'center',
    marginLeft: 10,
    marginRight: 10,
    borderStyle: 'solid',
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 10,
  },

  gumbText: {
        textAlign: 'center',
        textTransform: 'uppercase',
        fontSize: 15,
        justifyContent: 'center',
  },
});

