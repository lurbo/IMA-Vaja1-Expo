import { StyleSheet, Text, View, Image, ScrollView} from 'react-native';

export default function About() {
  return (
    <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll}>

      <Image
        source={require ("./assets/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.naslov}>Elektro in računalniška šola Velenje</Text>

      <Text style={styles.podnaslov}>Z bogato tradicijo, ki sega nazaj več kot šest desetletij, smo zavezani k vzdrževanju odličnosti.</Text>

      <Text style={styles.programiNaslov}>O aplikaciji</Text>
      <Text style={styles.programiOpis}>Aplikacija je nastala v okviru prve vaje pri predmetu Izdelava Mobilnih aplikacij.{"\n"}{"\n"}{"\n"}Verzija aplikacije: v3.0{"\n"}{"\n"}{"\n"}2026 © Filip Obrul</Text>

       <Image
          source={require ("./assets/lurbo.png")} 
          style={styles.slika}
        />

      </ScrollView>

    </View>


    
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    },

  naslov: {
    color: '#2fa0fb',
    fontSize: 25,
    fontWeight: '900',
    margin: '1%'
  },

  podnaslov: {
    fontWeight: '700',
    fontSize: 20,
    margin: '1%',
  },

  vmesni: {
    fontSize: 18,
  },

  programiNaslov: {
    fontWeight: '700',
    color: '#096ed2',
    fontSize: 17,
    margin: '1%',
    textAlign: 'center',
  },

  programiOpis: {
    fontSize: 15,
    textAlign: 'justify',
    fontStyle: 'italic',
    textAlign: 'center',

  },


  logo: {
    width: 100,
    height: 100,
  },

  scroll: {
    alignItems: 'center',
  },

  slika: {
    width: 100,
    height: 100,
  }
});

