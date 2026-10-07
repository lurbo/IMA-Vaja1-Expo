import { StyleSheet, View, Pressable, Text} from 'react-native';
import { useState } from 'react';
import Home from './home.js';
import More from './more.js';
import About from './about.js';
//importiramo ostale 3 strani aplikacije

//glavna apk oz footer (prestavlanje strani)
export default function App() {
    const [page, setPage] = useState(1);

  return (
     
    <View style={styles.container}>
      {/*ce je izbrana stran 1 prikazi home itd itd itd*/}
      <View style={styles.vsebina}>
      {page == 1 && <Home />} 
      {page == 2 && <More />}
      {page == 3 && <About />}    

      </View>
       <View style={styles.footer}>
        <Text style={styles.footer}>Šolski center Velenje{"\n"}Mavrica znanja z vami že 60 let</Text>
      </View>

      <View style={styles.gumbi}>

        <Pressable onPress={() => setPage(1)}>  {/*ko kliknes na tti text nastavi page na 1 - ti odpre tsto stran*/}
          <Text>  Home  </Text>
        </Pressable>

        <Pressable onPress={() => setPage(2)}>
          <Text>  More  </Text>
        </Pressable>

        <Pressable onPress={() => setPage(3)}>
          <Text>  About </Text>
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
    fontSize: 10,
  },
});

