/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import React, { useState, useEffect, useRef } from 'react';

import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  ScrollView,
  TextInput,
  Button,
  Alert,
  Switch,
  Image,
  FlatList,
  SectionList,
  ToastAndroid,
  BackHandler,
  PermissionsAndroid,
  DrawerLayoutAndroid,
  ActivityIndicator,
  Animated,
  KeyboardAvoidingView,
  Linking,
  Modal,
  PixelRatio,
  RefreshControl,
  Dimensions,
  Platform
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

function App() {

  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>

      {/* COMPONENTE STATUSBAR */}
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      />

      <AppContent />

    </SafeAreaProvider>
  );
}

function AppContent() {

  // COMPONENTE DRAWERLAYOUTANDROID
  const drawer = useRef(null);

  // ESTADOS
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');
  const [activo, setActivo] = useState(false);

  // COMPONENTE MODAL
  const [modalVisible, setModalVisible] = useState(false);

  // COMPONENTE REFRESHCONTROL
  const [refreshing, setRefreshing] = useState(false);

  // COMPONENTE ANIMATED
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // COMPONENTE DIMENSIONS
  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;

  // COMPONENTE PIXELRATIO
  const pixelDensity = PixelRatio.get();

  // COMPONENTE BACKHANDLER
  useEffect(() => {

    const backAction = () => {

      Alert.alert(
        "Salir",
        "¿Quieres salir?",
        [
          { text: "Cancelar", style: "cancel" },
          { text: "Sí", onPress: () => BackHandler.exitApp() }
        ]
      );

      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();

  }, []);

  // COMPONENTE ANIMATED
  useEffect(() => {

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: true
    }).start();

  }, []);

  // COMPONENTE REFRESHCONTROL
  const onRefresh = () => {

    setRefreshing(true);

    setTimeout(() => {

      setRefreshing(false);

      ToastAndroid.show(
        "Contenido actualizado",
        ToastAndroid.SHORT
      );

    }, 2000);

  };

  // COMPONENTE PERMISSIONSANDROID
  const pedirPermiso = async () => {

    try {

      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA
      );

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {

        Alert.alert("Permiso concedido");

      } else {

        Alert.alert("Permiso denegado");
      }

    } catch (err) {

      console.warn(err);
    }
  };

  // COMPONENTE LINKING
  const abrirPagina = async () => {

    const url = 'https://reactnative.dev';

    const supported = await Linking.canOpenURL(url);

    if (supported) {

      await Linking.openURL(url);

    } else {

      Alert.alert('No se puede abrir la URL');
    }
  };

  // FUNCIÓN PRINCIPAL
  const FUNCIONANDO = () => {

    const edadNumero = Number(edad);

    if (nombre.trim() === '' || edad.trim() === '') {

      Alert.alert('Error', 'Complete los campos');
      return;
    }

    if (isNaN(edadNumero)) {

      Alert.alert('Error', 'Edad inválida');
      return;
    }

    Alert.alert(
      'Datos',
      `Nombre: ${nombre}\nEdad: ${edadNumero}`
    );

    // COMPONENTE TOASTANDROID
    ToastAndroid.show(
      "Datos mostrados",
      ToastAndroid.SHORT
    );

    setModalVisible(true);
  };

  // COMPONENTE FLATLIST
  const lista = [
    { id: '1', item: 'Caballerito' },
    { id: '2', item: 'Hornet' },
    { id: '3', item: 'Hollow Knight' }
  ];

  // COMPONENTE SECTIONLIST
  const secciones = [
    {
      title: 'Easy Bosses',
      data: ['Falso Caballero', 'Rey Vengamosca']
    },
    {
      title: 'Difficult Bosses',
      data: ['Radiance', 'Hermanas de batalla']
    }
  ];

  // DRAWER
  const navigationView = () => (

    <View style={styles.drawerContainer}>

      <Text style={styles.drawerText}>
        Componente: DrawerLayoutAndroid
      </Text>

      <Button
        title="Cerrar menú"
        onPress={() => drawer.current?.closeDrawer()}
      />

    </View>
  );

  return (

    <DrawerLayoutAndroid
      ref={drawer}
      drawerWidth={250}
      drawerPosition="left"
      renderNavigationView={navigationView}
    >

      <SafeAreaView style={styles.container}>

        {/* COMPONENTE KEYBOARDAVOIDINGVIEW */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >

          <ScrollView
            contentContainerStyle={styles.scrollContent}

            // COMPONENTE REFRESHCONTROL
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
              />
            }
          >

            <View style={styles.mainContainer}>

              <Text style={styles.subtitulo}>
                Componente: DrawerLayoutAndroid
              </Text>

              <Button
                title="Abrir menú"
                onPress={() => drawer.current?.openDrawer()}
              />

              {/* COMPONENTE ANIMATED */}
              <Text style={styles.subtitulo}>
                Componente: Animated
              </Text>

              <Animated.View
                style={{
                  opacity: fadeAnim
                }}
              >

                <Text style={styles.titulo}>
                  Componentes React Native
                </Text>

              </Animated.View>

              <View style={styles.datsName}>

                <Text style={styles.dats}>
                  Nombre: Cristobal Lopez
                </Text>

                <Text style={styles.dats}>
                  Taller: UI Components
                </Text>

                <Text style={styles.dats}>
                  Fecha: 24/04/2026
                </Text>

              </View>

              {/* COMPONENTE TEXTINPUT */}
              <Text style={styles.subtitulo}>
                Componente: TextInput
              </Text>

              <View style={styles.form}>

                <TextInput
                  style={styles.input}
                  placeholder="Nombre"
                  placeholderTextColor="#999"
                  value={nombre}
                  onChangeText={setNombre}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Edad"
                  placeholderTextColor="#999"
                  value={edad}
                  onChangeText={setEdad}
                  keyboardType="numeric"
                />

                {/* COMPONENTE BUTTON */}
                <Text style={styles.subtitulo}>
                  Componente: Button
                </Text>

                <Button
                  title="Mostrar datos"
                  onPress={FUNCIONANDO}
                />

                <View style={{ marginTop: 10 }}>

                  <Button
                    title="Pedir permiso cámara"
                    onPress={pedirPermiso}
                  />

                </View>

                <View style={{ marginTop: 10 }}>

                  {/* COMPONENTE LINKING */}
                  <Text style={styles.subtitulo}>
                    Componente: Linking
                  </Text>

                  <Button
                    title="Abrir React Native Docs"
                    onPress={abrirPagina}
                  />

                </View>

              </View>

              {/* COMPONENTE SWITCH */}
              <Text style={styles.subtitulo}>
                Componente: Switch
              </Text>

              <View style={styles.switchContainer}>

                <Text style={styles.switchText}>
                  Estado:
                  {activo ? ' Activado' : ' Desactivado'}
                </Text>

                <Switch
                  value={activo}
                  onValueChange={setActivo}
                />

              </View>

              {/* COMPONENTE ACTIVITYINDICATOR */}
              <Text style={styles.subtitulo}>
                Componente: ActivityIndicator
              </Text>

              <ActivityIndicator
                size="large"
                color="#00ffff"
              />

              {/* COMPONENTE IMAGE */}
              <Text style={styles.subtitulo}>
                Componente: Image
              </Text>

              <Image
                source={{
                  uri: 'https://images.squarespace-cdn.com/content/v1/606d159a953867291018f801/6cf9fc95-a97a-42dd-840b-e4a48e26637b/HK_header.jpg'
                }}
                style={styles.image}
              />

              {/* COMPONENTE DIMENSIONS */}
              <Text style={styles.subtitulo}>
                Componente: Dimensions
              </Text>

              <Text style={styles.infoText}>
                Ancho pantalla: {windowWidth}
              </Text>

              <Text style={styles.infoText}>
                Alto pantalla: {windowHeight}
              </Text>

              {/* COMPONENTE PIXELRATIO */}
              <Text style={styles.subtitulo}>
                Componente: PixelRatio
              </Text>

              <Text style={styles.infoText}>
                Pixel Ratio: {pixelDensity}
              </Text>

              {/* COMPONENTE FLATLIST */}
              <Text style={styles.subtitulo}>
                Componente: FlatList
              </Text>

              <FlatList
                data={lista}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <Text style={styles.listItem}>
                    {item.item}
                  </Text>
                )}
              />

              {/* COMPONENTE SECTIONLIST */}
              <Text style={styles.subtitulo}>
                Componente: SectionList
              </Text>

              <SectionList
                sections={secciones}
                keyExtractor={(item, index) => item + index}
                renderItem={({ item }) => (
                  <Text style={styles.listItem}>
                    {item}
                  </Text>
                )}
                renderSectionHeader={({ section: { title } }) => (
                  <Text style={styles.sectionHeader}>
                    {title}
                  </Text>
                )}
              />

              {/* COMPONENTE MODAL */}
              <Text style={styles.subtitulo}>
                Componente: Modal
              </Text>

              <Button
                title="Abrir Modal"
                onPress={() => setModalVisible(true)}
              />

              <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
              >

                <View style={styles.modalContainer}>

                  <View style={styles.modalView}>

                    <Text style={styles.modalTitle}>
                      Ventana Modal
                    </Text>

                    <Text style={styles.modalText}>
                      Este es el componente Modal funcionando correctamente.
                    </Text>

                    <Text style={styles.modalText}>
                      Nombre ingresado: {nombre}
                    </Text>

                    <Text style={styles.modalText}>
                      Edad ingresada: {edad}
                    </Text>

                    <Button
                      title="Cerrar Modal"
                      onPress={() => setModalVisible(false)}
                    />

                  </View>

                </View>

              </Modal>

            </View>

          </ScrollView>

        </KeyboardAvoidingView>

      </SafeAreaView>

    </DrawerLayoutAndroid>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#000'
  },

  scrollContent: {
    alignItems: 'center',
    paddingVertical: 20
  },

  mainContainer: {
    width: '90%',
    backgroundColor: '#121212',
    padding: 15,
    borderRadius: 10
  },

  titulo: {
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20
  },

  subtitulo: {
    color: '#00ffff',
    marginTop: 15,
    marginBottom: 5,
    fontWeight: 'bold',
    fontSize: 16
  },

  datsName: {
    alignItems: 'center',
    marginBottom: 20
  },

  dats: {
    color: '#fff'
  },

  form: {
    marginBottom: 20
  },

  input: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5
  },

  switchContainer: {
    alignItems: 'center',
    marginBottom: 20
  },

  switchText: {
    color: '#fff'
  },

  image: {
    width: 250,
    height: 200,
    alignSelf: 'center',
    marginTop: 20
  },

  listItem: {
    color: '#fff',
    padding: 5
  },

  sectionHeader: {
    color: '#ff0000',
    fontWeight: 'bold'
  },

  drawerContainer: {
    flex: 1,
    backgroundColor: '#222',
    padding: 20
  },

  drawerText: {
    color: '#fff',
    fontSize: 20,
    marginBottom: 20
  },

  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)'
  },

  modalView: {
    backgroundColor: '#222',
    padding: 20,
    borderRadius: 10,
    width: '80%'
  },

  modalTitle: {
    color: '#00ffff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15
  },

  modalText: {
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center'
  },

  infoText: {
    color: '#00ffff',
    marginTop: 5
  }

});

export default App;