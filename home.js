import { StyleSheet, Text, View, Image, ScrollView} from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}> {/*v scrollable containerju uporabi stil scroll - sredinsko poravnavo*/}

          {/*za vir slike pogleda v main mapo, pa potem v assets itd*/}
        <Image
          source={require ("./assets/logo.png")} 
          style={styles.logo}
        />

        <Text style={styles.naslov}>Elektro in računalniška šola Velenje</Text>

        <Text style={styles.podnaslov}>Z bogato tradicijo, ki sega nazaj več kot šest desetletij, smo zavezani k vzdrževanju odličnosti.</Text>

        <Text style={styles.vmesni}>Spoznajte naše programe:</Text>

        <Text style={styles.programiNaslov}>Računalništvo:</Text>
        <Text style={styles.programiOpis}>Računalništvo in informatika sta danes ena izmed najhitreje razvijajočih se panog svetovnega gospodarstva. S pomočjo računalnika lahko komuniciramo po vsem svetu, trgujemo, se učimo in zabavamo, upravljamo stroje in naprave, opravljamo različne raziskave … Za delo s sodobnimi računalniškimi sistemi so potrebni strokovnjaki z znanjem računalništva.</Text>

        <Text style={styles.programiNaslov}>Elektrotehnika:</Text>
        <Text style={styles.programiOpis}>Elektrotehnika je široka tehniška veda, ki predstavlja temelje gospodarskega razvoja. Dandanes ni tehnološkega razvoja brez različnih strojev, naprav in sistemov, ki koristijo učinke električne energije. Težko si tudi predstavljamo življenje brez električne razsvetljave, gospodinjskih aparatov, naprav zabavne elektronike, računalnikov … Pomena električne energije se običajno zavemo šele takrat, kadar je njena dobava za krajši čas prekinjena. Trendi tehnološkega razvoja narekujejo vedno več elektrifikacije ob tem, da moramo energijo varčno uporabljati in jo čim bolj okolju prijazno proizvajati. To so izzivi, ki danes in v prihodnje kličejo po strokovnjakih z elektrotehniškimi znanji.</Text>
          
        <Text style={styles.programiNaslov}>Mehatronika:</Text>
        <Text style={styles.programiOpis}>V sodobnem svetu nam inteligentni stroji pomagajo že pri skoraj vseh opravilih, za njihovo projektiranje, vzdrževanje in upravljanje pa je potrebno široko tehniško znanje. Tega nudi program Tehnik mehatronike, ki združuje znanja iz strojnega, informacijskega  in elektrotehniškega področja.</Text>
     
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
  },

  programiOpis: {
    fontSize: 15,
    textAlign: 'justify',
    fontStyle: 'italic',
  },

  logo: {
    width: 100,
    height: 100,
  },

  scroll: {
    alignItems: 'center',
  }
});

