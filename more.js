import { StyleSheet, Text, View, Image, ScrollView} from 'react-native';

export default function More() {
  return (
    <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll}>

      <Image
        source={require ("./assets/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.naslov}>Elektro in računalniška šola Velenje</Text>

      <Text style={styles.podnaslov}>Z bogato tradicijo, ki sega nazaj več kot šest desetletij, smo zavezani k vzdrževanju odličnosti.</Text>

      <Text style={styles.programiNaslov}>Več o naši šoli:</Text>

      <Text style={styles.programiOpis}> Prevoz dijakov v šolo je v glavnem prilagojen pričetku in koncu pouka. Prevoz iz smeri Celja v Velenje je možen z vlakom in avtobusom. Prevozi iz drugih smeri v Velenje so možni z avtobusom. Avtobusno postajališče je v neposredni bližini šole. Dijaki imajo možnost nabave subvencionirane dijaške mesečne vozovnice. Dijaki iz bolj oddaljenih krajev imajo tudi možnost bivanja v dijaškem in študentskem domu Šolskega centra Velenje.{"\n"}{"\n"}{"\n"}S tem šolskim letom lahko začasno uporabljajo brezplačen mestni lokalni prevoz.

Dijaki imajo možnost prijave na subvencionirano prehrano. Malice – topel obrok organiziramo v času glavnega odmora v jedilnici stavbe Gaudeamus in na MIC-u. Lokacija je odvisna od dnevnega razporeda oddelka glede na urnik. Malica je organizirana v času glavnega, 45-minutnega odmora, ki je po drugi šolski uri ob 9.40, izjemoma zaradi posebnosti urnika tudi ob 10.30 ali 11.20. Na MIC-u, kjer poteka praktični pouk, pa je dolžina odmora 25 minut. {"\n"}{"\n"}{"\n"}Učbenike si lahko izposodijo v šoli iz učbeniškega sklada. 
Pred poukom in po pouku je čas za interesne dejavnosti – krožke.</Text>

    <Text style={styles.programiOpis}>
      {"\n"}Šola: {"\n"}{"\n"}</Text>

    <Image
          source={require ("./assets/sola1.jpg")} 
          style={styles.slika}
        />

      <Text style={styles.programiOpis}>
      {"\n"}MIC: {"\n"}{"\n"}</Text>

      <Image
          source={require ("./assets/sola2.jpg")} 
          style={styles.slika}
        />
      <Text style={styles.programiOpis}>
      {"\n"}MIC iz ptičje perspektive: {"\n"}{"\n"}</Text>

      <Image
          source={require ("./assets/sola3.jpg")} 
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
  },

  slika: {
    width: 400,
    height: 200,
    padding: 10,
  },
});

