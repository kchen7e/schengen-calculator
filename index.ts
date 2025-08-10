import { registerRootComponent } from 'expo';
import { defineBackgroundTask } from './src/services/LocationTrackingService';

import App from './App';

// Define background task before app starts
defineBackgroundTask();

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
