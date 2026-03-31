import { StyleSheet, Text, View } from 'react-native';
import { FlatList } from 'react-native-web';

export default function App() {

const tarefas =[

{id:"1",titulo:"Aprender Git"},
{id:"2",titulo:"Aprender fazer comit"},
{id:"3",titulo:"Aprender utilizar o GitHub"},

]

  return (
    <View style={styles.container}>
      <Text style={styles.titulo} >LISTA DE TAREFAS </Text>

      <FlatList
      data={tarefas}
      keyExtractor={(item)=>item.id}
      renderItem={({item})=>( 

        <Text style={styles.item}>{item.titulo}</Text>
      )}
      
        
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1c779f' ,
    alignItems: 'center',
  },

  titulo:{
fontSize: 75,
fontWeight: 'bold',
color: 'white',
marginBottom: 20,
fontStyle:'italic',
alignItems: 'center',

},


item:{ 
  padding:15,
  marginTop:10,
  backgroundColor:'#b7d6e8',
  borderRadius:5,
  color: 'black',
  
}
});
 
