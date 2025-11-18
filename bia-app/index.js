// index.js
import 'react-native-gesture-handler'; // CRÍTICO: Resolve o erro TurboModuleRegistry
import { registerRootComponent } from 'expo';
import App from './App';

registerRootComponent(App);