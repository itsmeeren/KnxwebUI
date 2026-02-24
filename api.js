/**
 * ============================================================
 *  api.js — Demo Mock Backend
 * ============================================================
 */

const API = (() => {

  const CONFIG = {
    BASE_URL: 'https://api.havells.com/v1',
    TIMEOUT: 8000,
  };

  // =========================
  // AUTH
  // =========================

  async function login(username, password) {
    await delay(800);

    if (username === 'demo' && password === 'demo123') {
      return {
        success: true,
        token: 'mock-token-123',
        user: { name: 'Demo User', email: username }
      };
    }

    return { success: false };
  }

  async function logout() {
    localStorage.removeItem('knx_token');
    localStorage.removeItem('knx_user');
    localStorage.removeItem('knx_devices');
  }

  // =========================
  // DEVICE DEFAULT STATE
  // =========================

  function getDefaultState(type) {
    switch (type) {
      case 'Light':
        return { power: true, brightness: 70 };
      case 'Fan':
        return { power: true, speed: 3 };
      case 'AC':
        return { power: true, temperature: 24, mode: 'Cool' };
      case 'Fridge':
        return { temperature: 4 };
      case 'Water Purifier':
        return { power: true, filterHealth: 80 };
      default:
        return { power: true };
    }
  }

  // =========================
  // DEVICES
  // =========================

  async function getDevices() {
    await delay(400);

    const saved = localStorage.getItem('knx_devices');
    if (saved) return JSON.parse(saved);

    const mockDevices = [
      {
        id: 1,
        name: 'Living Room Light',
        type: 'Light',
        icon: '💡',
        status: 'Online',
        room: 'Living Room',
        state: getDefaultState('Light')
      }
    ];

    localStorage.setItem('knx_devices', JSON.stringify(mockDevices));
    return mockDevices;
  }

  async function addDevice(deviceData) {
    await delay(300);

    const devices = JSON.parse(localStorage.getItem('knx_devices') || '[]');

    const newDevice = {
      id: Date.now(),
      ...deviceData,
      status: 'Online',
      state: getDefaultState(deviceData.type)
    };

    devices.push(newDevice);
    localStorage.setItem('knx_devices', JSON.stringify(devices));

    return { success: true };
  }

  async function removeDevice(id) {
    await delay(200);

    const devices = JSON.parse(localStorage.getItem('knx_devices') || '[]')
      .filter(d => d.id !== id);

    localStorage.setItem('knx_devices', JSON.stringify(devices));

    return { success: true };
  }

  async function sendCommand(deviceId, key, value) {
    await delay(200);

    const devices = JSON.parse(localStorage.getItem('knx_devices') || '[]');
    const device = devices.find(d => d.id === deviceId);

    if (!device) return { success: false };

    if (!device.state) device.state = {};
    device.state[key] = value;

    localStorage.setItem('knx_devices', JSON.stringify(devices));

    console.log("MOCK COMMAND:", deviceId, key, value);

    return { success: true };
  }

  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function isLoggedIn() {
    return !!localStorage.getItem('knx_token');
  }

  return {
    login,
    logout,
    getDevices,
    addDevice,
    removeDevice,
    sendCommand,
    isLoggedIn
  };

})();
