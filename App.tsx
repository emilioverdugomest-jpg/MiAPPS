import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

export default function App() {

  return (
    <View style={styles.container}>

      <Text style={styles.institucion}>
        MI INSTITUCIÓN
      </Text>

      <Text style={styles.bienvenida}>
        ¡Bienvenido!
      </Text>

      <Text style={styles.descripcion}>
        Nos alegra tenerte aquí.
        Conoce nuestros servicios académicos.
      </Text>

      <TouchableOpacity
        style={styles.boton}
        onPress={() =>
          Alert.alert(
            'Oferta académica',
            'Conoce nuestras carreras y programas académicos.'
          )
        }
      >
        <Text style={styles.textoBoton}>
          Oferta académica
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() =>
          Alert.alert(
            'Horarios',
            'Consulta los horarios de clases de nuestra institución.'
          )
        }
      >
        <Text style={styles.textoBoton}>
          Horarios
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() =>
          Alert.alert(
            'Contacto',
            'Puedes comunicarte con nuestra institución para más información.'
          )
        }
      >
        <Text style={styles.textoBoton}>
          Contacto
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FA',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  institucion: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#123B68',
    marginBottom: 35,
  },
  bienvenida: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#183B60',
    marginBottom: 12,
  },
  descripcion: {
    fontSize: 16,
    color: '#526477',
    textAlign: 'center',
    marginBottom: 35,
  },
  boton: {
    backgroundColor: '#2563EB',
    width: '100%',
    padding: 17,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});