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

      <Text style={styles.titulo}>
        Mi agenda
      </Text>

      <Text style={styles.nombre}>
        Emilio
      </Text>

      <Text style={styles.descripcion}>
        Bienvenido a tu agenda personal.
        Selecciona una opción:
      </Text>

      <TouchableOpacity
        style={styles.boton}
        onPress={() =>
          Alert.alert(
            'Clases',
            'Aquí puedes consultar tus clases y materias.'
          )
        }
      >
        <Text style={styles.textoBoton}>
          Clases
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() =>
          Alert.alert(
            'Actividades',
            'Aquí puedes consultar tus actividades pendientes.'
          )
        }
      >
        <Text style={styles.textoBoton}>
          Actividades
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() =>
          Alert.alert(
            'Recordatorios',
            'No olvides revisar tus tareas y compromisos.'
          )
        }
      >
        <Text style={styles.textoBoton}>
          Recordatorios
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F2F5FA',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#173B68',
    marginBottom: 15,
  },

  nombre: {
    fontSize: 22,
    color: '#2563EB',
    fontWeight: 'bold',
    marginBottom: 15,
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
    padding: 18,
    borderRadius: 12,
    marginBottom: 18,
    alignItems: 'center',
  },

  textoBoton: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

});