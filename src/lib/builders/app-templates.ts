export interface AppTemplate {
  id: string;
  name: string;
  keywords: string[];
  getScreens: (title: string) => string[];
  getCode: (title: string) => string;
  techStack: string[];
}

const TODO: AppTemplate = {
  id: "todo", name: "Task Manager",
  keywords: ["todo", "task", "list", "checklist", "productivity", "organize", "reminder", "note", "kanban", "to do"],
  getScreens: (t) => ["Home", "Add Task", "Edit Task", "Completed", "Settings"],
  getCode: (t) => `import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, StatusBar, Alert } from 'react-native';

const COLORS = { bg: '#0f172a', card: '#1e293b', primary: '#6366f1', accent: '#a78bfa', text: '#f1f5f9', muted: '#64748b', danger: '#ef4444' };

type Task = { id: string; text: string; done: boolean; priority: 'low' | 'medium' | 'high' };

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now().toString(), text: input, done: false, priority: 'medium' }]);
    setInput('');
  };

  const toggleTask = (id: string) => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const deleteTask = (id: string) => Alert.alert('Delete Task', 'Are you sure?', [
    { text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => setTasks(tasks.filter(t => t.id !== id)) }
  ]);

  const filtered = tasks.filter(t => filter === 'all' ? true : filter === 'active' ? !t.done : t.done);
  const counts = { all: tasks.length, active: tasks.filter(t => !t.done).length, done: tasks.filter(t => t.done).length };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>${t}</Text>
      <Text style={styles.count}>{counts.active} active / {counts.done} done</Text>
      <View style={styles.inputRow}>
        <TextInput style={styles.input} value={input} onChangeText={setInput} placeholder="Add a task..." placeholderTextColor={COLORS.muted} onSubmitEditing={addTask} />
        <TouchableOpacity style={styles.addBtn} onPress={addTask}><Text style={styles.addBtnText}>+</Text></TouchableOpacity>
      </View>
      <View style={styles.filterRow}>
        {(['all','active','done'] as const).map(f => (
          <TouchableOpacity key={f} style={[styles.filterBtn, filter === f && styles.filterActive]} onPress={() => setFilter(f)}>
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})</Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList data={filtered} keyExtractor={i => i.id} style={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.task} onPress={() => toggleTask(item.id)} onLongPress={() => deleteTask(item.id)}>
            <View style={[styles.checkbox, item.done && styles.checked]}>
              {item.done && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={[styles.taskText, item.done && styles.doneText]}>{item.text}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks here!</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingTop: 60, paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.text, textAlign: 'center', marginBottom: 4 },
  count: { fontSize: 13, color: COLORS.muted, textAlign: 'center', marginBottom: 20 },
  inputRow: { flexDirection: 'row', marginBottom: 16 },
  input: { flex: 1, backgroundColor: COLORS.card, color: COLORS.text, padding: 14, borderRadius: 12, fontSize: 15 },
  addBtn: { backgroundColor: COLORS.primary, width: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
  addBtnText: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  filterBtn: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 20, backgroundColor: COLORS.card },
  filterActive: { backgroundColor: COLORS.primary },
  filterText: { color: COLORS.muted, fontSize: 13, fontWeight: '600' },
  filterTextActive: { color: '#fff' },
  list: { flex: 1 },
  task: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, padding: 16, borderRadius: 12, marginBottom: 8 },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: COLORS.muted, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  checked: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  checkmark: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  taskText: { color: COLORS.text, fontSize: 15, flex: 1 },
  doneText: { textDecorationLine: 'line-through', color: COLORS.muted },
  empty: { color: COLORS.muted, textAlign: 'center', marginTop: 40, fontSize: 15 },
});`,
  techStack: ["React Native", "Expo", "TypeScript"],
};

const CHAT: AppTemplate = {
  id: "chat", name: "Messenger",
  keywords: ["chat", "messenger", "message", "messaging", "talk", "conversation", "texting", "social chat", "direct message"],
  getScreens: (t) => ["Chat List", "Conversation", "Profile", "Settings"],
  getCode: (t) => `import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, StatusBar, KeyboardAvoidingView, Platform } from 'react-native';

const COLORS = { bg: '#0f172a', card: '#1e293b', primary: '#3b82f6', secondary: '#8b5cf6', text: '#f1f5f9', muted: '#64748b', bubbleMine: '#3b82f6', bubbleOther: '#1e293b' };
const AUTO_REPLIES = ['Interesting! Tell me more.', 'Got it, thanks!', 'That sounds great.', 'Let me think about that.', 'Sure, no problem!', 'Awesome!'];

type Message = { id: string; text: string; me: boolean; time: string };

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Welcome to ${t}! Start chatting.', me: false, time: '12:00' }
  ]);
  const [input, setInput] = useState('');
  const flatRef = useRef<FlatList>(null);

  const send = () => {
    if (!input.trim()) return;
    const newMsg: Message = { id: Date.now().toString(), text: input, me: true, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setTimeout(() => {
      const reply: Message = { id: (Date.now() + 1).toString(), text: AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)], me: false, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      setMessages(prev => [...prev, reply]);
    }, 800 + Math.random() * 1200);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}><Text style={styles.title}>${t}</Text></View>
      <FlatList ref={flatRef} data={messages} keyExtractor={i => i.id} style={styles.chat}
        onContentSizeChange={() => flatRef.current?.scrollToEnd({ animated: true })}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.me ? styles.myBubble : styles.theirBubble]}>
            <Text style={styles.bubbleText}>{item.text}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput style={styles.input} value={input} onChangeText={setInput} placeholder="Type a message..." placeholderTextColor={COLORS.muted} onSubmitEditing={send} />
        <TouchableOpacity style={styles.sendBtn} onPress={send}><Text style={styles.sendText}>Send</Text></TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingTop: 60, paddingBottom: 16, paddingHorizontal: 20, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,.05)' },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.text, textAlign: 'center' },
  chat: { flex: 1, paddingHorizontal: 20, paddingTop: 12 },
  bubble: { maxWidth: '80%', padding: 12, borderRadius: 16, marginBottom: 8 },
  myBubble: { backgroundColor: COLORS.bubbleMine, alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  theirBubble: { backgroundColor: COLORS.bubbleOther, alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  bubbleText: { fontSize: 15, color: COLORS.text, lineHeight: 20 },
  time: { fontSize: 11, color: 'rgba(255,255,255,.5)', marginTop: 4, alignSelf: 'flex-end' },
  inputRow: { flexDirection: 'row', padding: 12, backgroundColor: COLORS.card, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,.05)' },
  input: { flex: 1, backgroundColor: COLORS.bg, color: COLORS.text, padding: 14, borderRadius: 24, fontSize: 15, paddingHorizontal: 20 },
  sendBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 20, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  sendText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});`,
  techStack: ["React Native", "Expo", "TypeScript"],
};

const WEATHER: AppTemplate = {
  id: "weather", name: "Weather App",
  keywords: ["weather", "forecast", "climate", "temperature", "rain", "sunny", "storm", "meteo", "wind", "humidity"],
  getScreens: (t) => ["Home", "Hourly Forecast", "7-Day Forecast", "Cities", "Settings"],
  getCode: (t) => `import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar, ActivityIndicator, RefreshControl } from 'react-native';

const COLORS = { bg: '#0f172a', card: '#1e293b', primary: '#0ea5e9', accent: '#38bdf8', text: '#f1f5f9', muted: '#64748b', warm: '#f59e0b', cold: '#60a5fa' };
const CITIES = [
  { name: 'New York', lat: 40.71, lon: -74.01 },
  { name: 'London', lat: 51.51, lon: -0.13 },
  { name: 'Tokyo', lat: 35.68, lon: 139.69 },
  { name: 'Sydney', lat: -33.87, lon: 151.21 },
  { name: 'Dubai', lat: 25.20, lon: 55.27 },
  { name: 'Paris', lat: 48.86, lon: 2.35 },
  { name: 'Mumbai', lat: 19.08, lon: 72.88 },
  { name: 'Singapore', lat: 1.35, lon: 103.82 },
];
const WMO_CODES: Record<number, { label: string; icon: string }> = {
  0: { label: 'Clear', icon: '☀️' }, 1: { label: 'Mainly Clear', icon: '🌤' }, 2: { label: 'Partly Cloudy', icon: '⛅' }, 3: { label: 'Overcast', icon: '☁️' },
  45: { label: 'Foggy', icon: '🌫' }, 48: { label: 'Fog', icon: '🌫' },
  51: { label: 'Light Drizzle', icon: '🌦' }, 53: { label: 'Drizzle', icon: '🌦' }, 55: { label: 'Heavy Drizzle', icon: '🌧' },
  61: { label: 'Light Rain', icon: '🌦' }, 63: { label: 'Rain', icon: '🌧' }, 65: { label: 'Heavy Rain', icon: '🌧' },
  71: { label: 'Light Snow', icon: '🌨' }, 73: { label: 'Snow', icon: '❄️' }, 75: { label: 'Heavy Snow', icon: '❄️' },
  80: { label: 'Rain Showers', icon: '🌦' }, 81: { label: 'Showers', icon: '🌧' }, 95: { label: 'Thunderstorm', icon: '⛈' },
};

type WeatherData = { temp: number; code: number; wind: number; humidity: number };

function WeatherCard({ city }: { city: typeof CITIES[0] }) {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(\`https://api.open-meteo.com/v1/forecast?latitude=\${city.lat}&longitude=\${city.lon}&current_weather=true&hourly=relativehumidity_2m\`)
      .then(r => r.json()).then(d => {
        if (d.current_weather) setData({ temp: d.current_weather.temperature, code: d.current_weather.weathercode, wind: d.current_weather.windspeed, humidity: d.hourly?.relativehumidity_2m?.[0] || 50 });
        setLoading(false);
      }).catch(() => { setData({ temp: Math.round(15 + Math.random() * 20), code: [0,1,2,3,45,51,61,95][Math.floor(Math.random()*8)], wind: Math.round(Math.random()*30), humidity: Math.round(40+Math.random()*50) }); setLoading(false); });
  }, []);
  const w = data ? WMO_CODES[data.code] || WMO_CODES[0] : WMO_CODES[0];
  if (loading) return <View style={styles.card}><ActivityIndicator color={COLORS.primary} /></View>;
  return (
    <View style={styles.card}>
      <View style={styles.cardLeft}><Text style={styles.city}>{city.name}</Text><Text style={styles.desc}>{w.label}</Text></View>
      <Text style={styles.icon}>{w.icon}</Text>
      <View style={styles.cardRight}>
        <Text style={[styles.temp, data!.temp > 25 ? { color: COLORS.warm } : { color: COLORS.cold }]}>{Math.round(data!.temp)}°</Text>
        <Text style={styles.wind}>{data!.wind} km/h</Text>
      </View>
    </View>
  );
}

export default function App() {
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1500); };
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>${t}</Text>
      <Text style={styles.subtitle}>Global Weather</Text>
      <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}>
        {CITIES.map(c => <WeatherCard key={c.name} city={c} />)}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingTop: 60, paddingHorizontal: 16 },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.text, textAlign: 'center' },
  subtitle: { fontSize: 14, color: COLORS.muted, textAlign: 'center', marginBottom: 20 },
  card: { backgroundColor: COLORS.card, borderRadius: 16, padding: 18, marginBottom: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardLeft: { flex: 1 }, city: { fontSize: 18, fontWeight: '700', color: COLORS.text }, desc: { fontSize: 13, color: COLORS.muted, marginTop: 2 },
  icon: { fontSize: 36, marginHorizontal: 12 }, cardRight: { alignItems: 'flex-end' },
  temp: { fontSize: 30, fontWeight: '800' }, wind: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
});`,
  techStack: ["React Native", "Expo", "TypeScript"],
};

const FITNESS: AppTemplate = {
  id: "fitness", name: "Fitness Tracker",
  keywords: ["fitness", "workout", "gym", "exercise", "health", "training", "run", "running", "step", "calorie", "weight lifting", "yoga", "cardio", "muscle", "diet"],
  getScreens: (t) => ["Dashboard", "Workout", "Progress", "Meal Plan", "Settings"],
  getCode: (t) => `import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, ScrollView } from 'react-native';

const COLORS = { bg: '#0a0f1a', card: '#162032', primary: '#22c55e', accent: '#4ade80', secondary: '#f59e0b', text: '#f1f5f9', muted: '#64748b', danger: '#ef4444' };

const WORKOUTS = [
  { name: 'Push-ups', sets: 3, reps: 15, icon: '💪', color: '#ef4444' },
  { name: 'Squats', sets: 4, reps: 12, icon: '🦵', color: '#3b82f6' },
  { name: 'Pull-ups', sets: 3, reps: 8, icon: '🏋️', color: '#f59e0b' },
  { name: 'Plank', sets: 3, reps: '60s', icon: '🧘', color: '#8b5cf6' },
  { name: 'Crunches', sets: 3, reps: 20, icon: '🔥', color: '#ec4899' },
  { name: 'Dumbbell Curl', sets: 3, reps: 12, icon: '💪', color: '#22c55e' },
];

export default function App() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [streak, setStreak] = useState(7);
  const toggle = (name: string) => setCompleted(prev => prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]);
  const progress = Math.round((completed.length / WORKOUTS.length) * 100);
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View><Text style={styles.title}>${t}</Text><Text style={styles.subtitle}>Today's Workout</Text></View>
          <View style={styles.streakBadge}><Text style={styles.streakIcon}>🔥</Text><Text style={styles.streakText}>{streak} day streak</Text></View>
        </View>
        <View style={styles.progressCard}>
          <View style={styles.progressBar}><View style={[styles.progressFill, { width: progress + '%' }]} /></View>
          <Text style={styles.progressText}>{completed.length}/{WORKOUTS.length} exercises done</Text>
        </View>
        {WORKOUTS.map(w => {
          const done = completed.includes(w.name);
          return (
            <TouchableOpacity key={w.name} style={[styles.workoutCard, done && styles.workoutDone]} onPress={() => toggle(w.name)}>
              <Text style={styles.workoutIcon}>{w.icon}</Text>
              <View style={styles.workoutInfo}><Text style={[styles.workoutName, done && styles.textDone]}>{w.name}</Text><Text style={styles.workoutSets}>{w.sets} × {w.reps}</Text></View>
              <View style={[styles.workoutCheck, done && styles.workoutChecked]}>
                {done && <Text style={styles.checkIcon}>✓</Text>}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingTop: 60, paddingHorizontal: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 26, fontWeight: '800', color: COLORS.text }, subtitle: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  streakBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 },
  streakIcon: { fontSize: 16 }, streakText: { color: COLORS.secondary, fontWeight: '600', fontSize: 13, marginLeft: 4 },
  progressCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 20, marginBottom: 20 },
  progressBar: { height: 8, backgroundColor: 'rgba(255,255,255,.1)', borderRadius: 4, marginBottom: 10 },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 4 },
  progressText: { color: COLORS.muted, fontSize: 13, textAlign: 'center' },
  workoutCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 14, padding: 16, marginBottom: 10 },
  workoutDone: { opacity: 0.6 }, workoutIcon: { fontSize: 28, marginRight: 14 },
  workoutInfo: { flex: 1 }, workoutName: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  textDone: { textDecorationLine: 'line-through', color: COLORS.muted },
  workoutSets: { fontSize: 13, color: COLORS.muted, marginTop: 2 },
  workoutCheck: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: COLORS.muted, alignItems: 'center', justifyContent: 'center' },
  workoutChecked: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  checkIcon: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
});`,
  techStack: ["React Native", "Expo", "TypeScript"],
};

const ECOMMERCE: AppTemplate = {
  id: "ecommerce", name: "E-Commerce",
  keywords: ["ecommerce", "e-commerce", "shop", "store", "marketplace", "product", "shopping", "buy", "sell", "cart", "checkout", "order", "retail", "catalog", "wishlist"],
  getScreens: (t) => ["Home", "Search", "Product Detail", "Cart", "Checkout", "Orders", "Profile"],
  getCode: (t) => `import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, StatusBar, Image, ScrollView } from 'react-native';

const COLORS = { bg: '#0f172a', card: '#1e293b', primary: '#f59e0b', accent: '#fbbf24', text: '#f1f5f9', muted: '#64748b', danger: '#ef4444', success: '#22c55e' };

const PRODUCTS = [
  { id: '1', name: 'Wireless Headphones', price: 79.99, icon: '🎧', color: '#8b5cf6', desc: 'Premium noise-canceling wireless headphones with 30h battery.' },
  { id: '2', name: 'Smart Watch', price: 199.99, icon: '⌚', color: '#3b82f6', desc: 'Fitness tracker with heart rate, GPS, and sleep monitoring.' },
  { id: '3', name: 'Laptop Stand', price: 49.99, icon: '💻', color: '#22c55e', desc: 'Ergonomic aluminum stand for laptops up to 16 inches.' },
  { id: '4', name: 'USB-C Hub', price: 34.99, icon: '🔌', color: '#f59e0b', desc: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader.' },
  { id: '5', name: 'Phone Case', price: 24.99, icon: '📱', color: '#ef4444', desc: 'Shockproof silicone case with magnetic ring stand.' },
  { id: '6', name: 'Desk Lamp', price: 59.99, icon: '💡', color: '#ec4899', desc: 'LED desk lamp with 5 brightness levels and USB charging.' },
];

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [view, setView] = useState<'shop' | 'cart'>('shop');
  const addToCart = (id: string) => setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  const removeFromCart = (id: string) => setCart(prev => { const n = { ...prev }; if (n[id] <= 1) delete n[id]; else n[id]--; return n; });
  const total = Object.entries(cart).reduce((sum, [id, qty]) => sum + (PRODUCTS.find(p => p.id === id)?.price || 0) * qty, 0);
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  if (view === 'cart') return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}><TouchableOpacity onPress={() => setView('shop')}><Text style={styles.backBtn}>← Back</Text></TouchableOpacity><Text style={styles.title}>Cart ({cartCount})</Text><View style={{ width: 50 }} /></View>
      <FlatList data={Object.keys(cart)} keyExtractor={i => i} renderItem={({ item }) => {
        const p = PRODUCTS.find(pr => pr.id === item)!;
        return <View style={styles.cartItem}><Text style={{ fontSize: 28 }}>{p.icon}</Text><View style={{ flex: 1, marginLeft: 12 }}><Text style={styles.cartName}>{p.name}</Text><Text style={styles.cartPrice}>£{(p.price * cart[item]).toFixed(2)}</Text></View><View style={styles.qtyRow}><TouchableOpacity style={styles.qtyBtn} onPress={() => removeFromCart(item)}><Text style={styles.qtyBtnText}>-</Text></TouchableOpacity><Text style={styles.qty}>{cart[item]}</Text><TouchableOpacity style={styles.qtyBtn} onPress={() => addToCart(item)}><Text style={styles.qtyBtnText}>+</Text></TouchableOpacity></View></View>;
      }} ListEmptyComponent={<Text style={styles.empty}>Your cart is empty</Text>} />
      {cartCount > 0 && <View style={styles.totalRow}><Text style={styles.totalLabel}>Total:</Text><Text style={styles.totalAmount}>£{total.toFixed(2)}</Text></View>}
      <TouchableOpacity style={styles.checkoutBtn}><Text style={styles.checkoutText}>Checkout</Text></TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}><Text style={styles.title}>${t}</Text><TouchableOpacity onPress={() => setView('cart')}><Text style={styles.cartIcon}>🛒 {cartCount > 0 && <Text style={styles.cartBadge}>{cartCount}</Text>}</Text></TouchableOpacity></View>
      <FlatList data={PRODUCTS} keyExtractor={i => i.id} numColumns={2} columnWrapperStyle={{ gap: 10 }} contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            <View style={[styles.productIcon, { backgroundColor: item.color + '22' }]}><Text style={{ fontSize: 36 }}>{item.icon}</Text></View>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productPrice}>£{item.price.toFixed(2)}</Text>
            <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(item.id)}><Text style={styles.addBtnText}>Add to Cart</Text></TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingTop: 60, paddingHorizontal: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, paddingHorizontal: 4 },
  backBtn: { color: COLORS.primary, fontSize: 16, fontWeight: '600' },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  cartIcon: { fontSize: 22 }, cartBadge: { backgroundColor: COLORS.danger, color: '#fff', fontSize: 11, paddingHorizontal: 6, paddingVertical: 1, borderRadius: 8, marginLeft: 2 },
  productCard: { flex: 1, backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginBottom: 10, alignItems: 'center' },
  productIcon: { width: 70, height: 70, borderRadius: 35, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  productName: { fontSize: 14, fontWeight: '600', color: COLORS.text, textAlign: 'center' },
  productPrice: { fontSize: 18, fontWeight: '800', color: COLORS.primary, marginVertical: 8 },
  addBtn: { backgroundColor: COLORS.primary, paddingVertical: 8, paddingHorizontal: 20, borderRadius: 20 },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  cartItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 14, padding: 14, marginBottom: 8 },
  cartName: { fontSize: 15, fontWeight: '600', color: COLORS.text },
  cartPrice: { fontSize: 16, fontWeight: '800', color: COLORS.primary, marginTop: 2 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.muted, alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { color: COLORS.text, fontSize: 18, fontWeight: '700' }, qty: { color: COLORS.text, fontSize: 16, fontWeight: '700', width: 24, textAlign: 'center' },
  empty: { color: COLORS.muted, textAlign: 'center', marginTop: 40, fontSize: 16 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, backgroundColor: COLORS.card, borderRadius: 14, marginTop: 8 },
  totalLabel: { fontSize: 18, fontWeight: '600', color: COLORS.text },
  totalAmount: { fontSize: 22, fontWeight: '800', color: COLORS.primary },
  checkoutBtn: { backgroundColor: COLORS.success, padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 10, marginBottom: 30 },
  checkoutText: { color: '#fff', fontSize: 18, fontWeight: '800' },
});`,
  techStack: ["React Native", "Expo", "TypeScript"],
};

const MUSIC: AppTemplate = {
  id: "music", name: "Music Player",
  keywords: ["music", "player", "song", "playlist", "album", "audio", "podcast", "stream", "mp3", "spotify", "sound", "radio"],
  getScreens: (t) => ["Home", "Search", "Playlist", "Now Playing", "Library"],
  getCode: (t) => `import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, StatusBar } from 'react-native';

const COLORS = { bg: '#0a0a1a', card: '#1a1a2e', primary: '#8b5cf6', accent: '#a78bfa', text: '#f1f5f9', muted: '#64748b', active: '#22c55e' };

const SONGS = [
  { id: '1', title: 'Midnight Dreams', artist: 'Luna Wave', duration: '3:42', icon: '🌙', color: '#6366f1' },
  { id: '2', title: 'Electric Sunset', artist: 'Neon Pulse', duration: '4:15', icon: '🌅', color: '#f59e0b' },
  { id: '3', title: 'Ocean Breeze', artist: 'Calm Waters', duration: '5:01', icon: '🌊', color: '#0ea5e9' },
  { id: '4', title: 'City Lights', artist: 'Urban Flow', duration: '3:28', icon: '🌃', color: '#ec4899' },
  { id: '5', title: 'Starlight', artist: 'Cosmic Drift', duration: '4:50', icon: '⭐', color: '#22c55e' },
  { id: '6', title: 'Rainy Day', artist: 'Cloud Nine', duration: '3:55', icon: '☔', color: '#64748b' },
  { id: '7', title: 'Fire Dance', artist: 'Blaze Rhythm', duration: '4:32', icon: '🔥', color: '#ef4444' },
  { id: '8', title: 'Golden Hour', artist: 'Sunset Vibes', duration: '3:18', icon: '🌇', color: '#f97316' },
];

export default function App() {
  const [current, setCurrent] = useState<typeof SONGS[0] | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<any>(null);

  const play = (song: typeof SONGS[0]) => {
    if (current?.id === song.id) { setPlaying(!playing); if (playing) clearInterval(intervalRef.current); else intervalRef.current = setInterval(() => setProgress(p => Math.min(p + 1, 100)), 300); }
    else { setCurrent(song); setPlaying(true); setProgress(0); clearInterval(intervalRef.current); intervalRef.current = setInterval(() => setProgress(p => Math.min(p + 1, 100)), 300); }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>${t}</Text>
      <FlatList data={SONGS} keyExtractor={i => i.id} style={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.song, current?.id === item.id && styles.songActive]} onPress={() => play(item)}>
            <View style={[styles.songIcon, { backgroundColor: item.color + '33' }]}><Text style={{ fontSize: 20 }}>{item.icon}</Text></View>
            <View style={{ flex: 1, marginLeft: 12 }}><Text style={styles.songTitle}>{item.title}</Text><Text style={styles.songArtist}>{item.artist}</Text></View>
            <View style={{ alignItems: 'flex-end' }}><Text style={styles.songDuration}>{item.duration}</Text></View>
          </TouchableOpacity>
        )}
      />
      {current && (
        <View style={styles.nowPlaying}>
          <View style={styles.progressBar}><View style={[styles.progressFill, { width: progress + '%' }]} /></View>
          <View style={styles.playerRow}>
            <View><Text style={styles.nowTitle}>{current.title}</Text><Text style={styles.nowArtist}>{current.artist}</Text></View>
            <View style={styles.controls}>
              <TouchableOpacity onPress={() => play(current)}><Text style={styles.ctrlIcon}>{playing ? '⏸' : '▶️'}</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingTop: 60, paddingHorizontal: 16 },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.text, textAlign: 'center', marginBottom: 20 },
  list: { flex: 1 },
  song: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 14, padding: 14, marginBottom: 8 },
  songActive: { borderWidth: 1, borderColor: COLORS.primary },
  songIcon: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  songTitle: { fontSize: 15, fontWeight: '600', color: COLORS.text },
  songArtist: { fontSize: 13, color: COLORS.muted, marginTop: 1 },
  songDuration: { fontSize: 13, color: COLORS.muted },
  nowPlaying: { backgroundColor: COLORS.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, marginHorizontal: -16, marginTop: 8 },
  progressBar: { height: 3, backgroundColor: 'rgba(255,255,255,.1)', borderRadius: 2, marginBottom: 16 },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 2 },
  playerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  nowTitle: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  nowArtist: { fontSize: 13, color: COLORS.muted, marginTop: 2 },
  controls: { flexDirection: 'row', gap: 16 },
  ctrlIcon: { fontSize: 28 },
});`,
  techStack: ["React Native", "Expo", "TypeScript"],
};

const SOCIAL: AppTemplate = {
  id: "social", name: "Social Feed",
  keywords: ["social", "feed", "post", "timeline", "social media", "instagram", "twitter", "reddit", "forum", "community", "profile", "follow", "like", "share", "comment"],
  getScreens: (t) => ["Feed", "Explore", "Create Post", "Notifications", "Profile", "Settings"],
  getCode: (t) => `import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, StatusBar, TextInput } from 'react-native';

const COLORS = { bg: '#0f172a', card: '#1e293b', primary: '#3b82f6', accent: '#60a5fa', text: '#f1f5f9', muted: '#64748b', danger: '#ef4444', success: '#22c55e' };

const INITIAL_POSTS = [
  { id: '1', user: 'TechGuru', handle: '@techguru', text: 'Just launched our new AI-powered app! The future is here. 🚀', likes: 142, comments: 23, time: '2h ago', avatar: '👨‍💻', liked: false },
  { id: '2', user: 'NatureLover', handle: '@nature', text: 'Sunset at the beach today. Absolutely breathtaking! 🌅', likes: 89, comments: 12, time: '4h ago', avatar: '🌿', liked: true },
  { id: '3', user: 'CodeMaster', handle: '@coder', text: 'Hot take: TypeScript > JavaScript. Fight me. 🗿', likes: 256, comments: 67, time: '6h ago', avatar: '🧙', liked: false },
  { id: '4', user: 'Foodie', handle: '@foodie', text: 'Made homemade pasta from scratch. Turned out amazing! 🍝', likes: 73, comments: 8, time: '8h ago', avatar: '👨‍🍳', liked: false },
  { id: '5', user: 'TravelBug', handle: '@travel', text: 'Exploring the streets of Tokyo. Every corner is a photo op! 📸', likes: 198, comments: 31, time: '12h ago', avatar: '✈️', liked: true },
];

export default function App() {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [newPost, setNewPost] = useState('');

  const toggleLike = (id: string) => setPosts(posts.map(p => p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p));

  const addPost = () => {
    if (!newPost.trim()) return;
    setPosts([{ id: Date.now().toString(), user: 'You', handle: '@you', text: newPost, likes: 0, comments: 0, time: 'Just now', avatar: '🙋', liked: false }, ...posts]);
    setNewPost('');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>${t}</Text>
      <View style={styles.postInput}>
        <TextInput style={styles.input} value={newPost} onChangeText={setNewPost} placeholder="What's on your mind?" placeholderTextColor={COLORS.muted} multiline />
        <TouchableOpacity style={styles.postBtn} onPress={addPost}><Text style={styles.postBtnText}>Post</Text></TouchableOpacity>
      </View>
      <FlatList data={posts} keyExtractor={i => i.id} style={styles.feed}
        renderItem={({ item }) => (
          <View style={styles.post}>
            <View style={styles.postHeader}><Text style={styles.avatar}>{item.avatar}</Text><View><Text style={styles.user}>{item.user}</Text><Text style={styles.handle}>{item.handle} · {item.time}</Text></View></View>
            <Text style={styles.postText}>{item.text}</Text>
            <View style={styles.postActions}>
              <TouchableOpacity style={styles.actionBtn} onPress={() => toggleLike(item.id)}>
                <Text style={[styles.actionIcon, item.liked && { color: COLORS.danger }]}>{item.liked ? '❤️' : '🤍'}</Text>
                <Text style={styles.actionCount}>{item.likes}</Text>
              </TouchableOpacity>
              <View style={styles.actionBtn}><Text style={styles.actionIcon}>💬</Text><Text style={styles.actionCount}>{item.comments}</Text></View>
              <TouchableOpacity style={styles.actionBtn}><Text style={styles.actionIcon}>🔄</Text></TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingTop: 60, paddingHorizontal: 16 },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.text, textAlign: 'center', marginBottom: 16 },
  postInput: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: 14, padding: 12, marginBottom: 16, alignItems: 'flex-end' },
  input: { flex: 1, color: COLORS.text, fontSize: 14, maxHeight: 80 },
  postBtn: { backgroundColor: COLORS.primary, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 10, marginLeft: 8 },
  postBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  feed: { flex: 1 },
  post: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginBottom: 12 },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { fontSize: 32, marginRight: 10 }, user: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  handle: { fontSize: 12, color: COLORS.muted, marginTop: 1 },
  postText: { fontSize: 15, color: COLORS.text, lineHeight: 22, marginBottom: 12 },
  postActions: { flexDirection: 'row', gap: 20, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,.05)', paddingTop: 10 },
  actionBtn: { flexDirection: 'row', alignItems: 'center' },
  actionIcon: { fontSize: 16, marginRight: 4 }, actionCount: { color: COLORS.muted, fontSize: 13 },
});`,
  techStack: ["React Native", "Expo", "TypeScript"],
};

const FOOD: AppTemplate = {
  id: "food", name: "Food Delivery",
  keywords: ["food", "restaurant", "delivery", "menu", "order", "takeout", "pizza", "burger", "sushi", "dinner", "lunch", "breakfast", "recipe", "cooking", "meal", "eat"],
  getScreens: (t) => ["Home", "Search", "Restaurant", "Cart", "Orders", "Profile"],
  getCode: (t) => `import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, StatusBar, ScrollView } from 'react-native';

const COLORS = { bg: '#0f172a', card: '#1e293b', primary: '#f97316', accent: '#fb923c', text: '#f1f5f9', muted: '#64748b', success: '#22c55e', danger: '#ef4444' };

const RESTAURANTS = [
  { id: '1', name: 'Pizza Paradise', rating: 4.8, time: '25-35 min', icon: '🍕', color: '#ef4444', items: [{ name: 'Margherita', price: 12.99 }, { name: 'Pepperoni', price: 14.99 }, { name: 'BBQ Chicken', price: 16.99 }] },
  { id: '2', name: 'Sushi Master', rating: 4.9, time: '30-40 min', icon: '🍣', color: '#22c55e', items: [{ name: 'Salmon Roll', price: 8.99 }, { name: 'Dragon Roll', price: 12.99 }, { name: 'Sashimi Set', price: 24.99 }] },
  { id: '3', name: 'Burger King', rating: 4.5, time: '20-30 min', icon: '🍔', color: '#f59e0b', items: [{ name: 'Classic Burger', price: 9.99 }, { name: 'Double Cheese', price: 13.99 }, { name: 'Veggie Burger', price: 10.99 }] },
  { id: '4', name: 'Taco Fiesta', rating: 4.6, time: '25-35 min', icon: '🌮', color: '#8b5cf6', items: [{ name: 'Chicken Taco', price: 4.99 }, { name: 'Beef Burrito', price: 8.99 }, { name: 'Nachos', price: 7.99 }] },
];

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState<typeof RESTAURANTS[0] | null>(null);

  const add = (name: string) => setCart(prev => ({ ...prev, [name]: (prev[name] || 0) + 1 }));
  const remove = (name: string) => setCart(prev => { const n = { ...prev }; if (n[name] <= 1) delete n[name]; else n[name]--; return n; });
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(cart).reduce((sum, [name, qty]) => sum + qty * (selected ? selected.items.find(i => i.name === name)?.price || 0 : 0), 0);

  if (selected) return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}><TouchableOpacity onPress={() => setSelected(null)}><Text style={styles.backBtn}>← Back</Text></TouchableOpacity><Text style={styles.title}>{selected.name}</Text><View style={{ width: 50 }} /></View>
      <FlatList data={selected.items} keyExtractor={i => i.name} renderItem={({ item }) => (
        <View style={styles.menuItem}><View style={[styles.menuIcon, { backgroundColor: selected.color + '33' }]}><Text style={{ fontSize: 24 }}>{selected.icon}</Text></View><View style={{ flex: 1, marginLeft: 12 }}><Text style={styles.itemName}>{item.name}</Text><Text style={styles.itemPrice}>£{item.price.toFixed(2)}</Text></View><View style={styles.qtyRow}><TouchableOpacity style={styles.qtyBtn} onPress={() => remove(item.name)}><Text style={styles.qtyBtnText}>-</Text></TouchableOpacity><Text style={styles.qty}>{cart[item.name] || 0}</Text><TouchableOpacity style={styles.qtyBtn} onPress={() => add(item.name)}><Text style={styles.qtyBtnText}>+</Text></TouchableOpacity></View></View>
      )} />
      {cartCount > 0 && <View style={styles.cartSummary}><View><Text style={styles.cartItems}>{cartCount} items</Text><Text style={styles.cartTotal}>£{total.toFixed(2)}</Text></View><TouchableOpacity style={styles.checkoutBtn}><Text style={styles.checkoutText}>Checkout</Text></TouchableOpacity></View>}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>${t}</Text>
      <View style={styles.locationBar}><Text style={styles.locIcon}>📍</Text><Text style={styles.locText}>Delivering to: Home</Text></View>
      <FlatList data={RESTAURANTS} keyExtractor={i => i.id} renderItem={({ item }) => (
        <TouchableOpacity style={styles.restaurant} onPress={() => setSelected(item)}>
          <View style={[styles.restIcon, { backgroundColor: item.color + '22' }]}><Text style={{ fontSize: 36 }}>{item.icon}</Text></View>
          <View style={{ flex: 1, marginLeft: 14 }}><Text style={styles.restName}>{item.name}</Text><View style={{ flexDirection: 'row', marginTop: 4, gap: 12 }}><Text style={styles.restRating}>⭐ {item.rating}</Text><Text style={styles.restTime}>🕐 {item.time}</Text></View></View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      )} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingTop: 60, paddingHorizontal: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  backBtn: { color: COLORS.primary, fontSize: 16, fontWeight: '600' },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  locationBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, padding: 12, borderRadius: 12, marginBottom: 16 },
  locIcon: { fontSize: 16 }, locText: { color: COLORS.muted, fontSize: 14, marginLeft: 8 },
  restaurant: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginBottom: 10 },
  restIcon: { width: 64, height: 64, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  restName: { fontSize: 17, fontWeight: '700', color: COLORS.text },
  restRating: { fontSize: 13, color: COLORS.muted }, restTime: { fontSize: 13, color: COLORS.muted },
  arrow: { fontSize: 28, color: COLORS.muted, marginLeft: 8 },
  menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 14, padding: 14, marginBottom: 8 },
  menuIcon: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  itemName: { fontSize: 15, fontWeight: '600', color: COLORS.text }, itemPrice: { fontSize: 16, fontWeight: '800', color: COLORS.primary, marginTop: 2 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  qtyBtn: { width: 30, height: 30, borderRadius: 15, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.muted, alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { color: COLORS.text, fontSize: 16, fontWeight: '700' }, qty: { color: COLORS.text, fontSize: 15, fontWeight: '700', width: 20, textAlign: 'center' },
  cartSummary: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginVertical: 12 },
  cartItems: { color: COLORS.muted, fontSize: 14 }, cartTotal: { fontSize: 22, fontWeight: '800', color: COLORS.primary },
  checkoutBtn: { backgroundColor: COLORS.success, paddingVertical: 12, paddingHorizontal: 28, borderRadius: 14 },
  checkoutText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});`,
  techStack: ["React Native", "Expo", "TypeScript"],
};

const NOTES: AppTemplate = {
  id: "notes", name: "Notes & Journal",
  keywords: ["note", "journal", "diary", "memo", "notebook", "writing", "ideas", "brainstorm", "document", "markdown", "keep", "reminder"],
  getScreens: (t) => ["Notes List", "Editor", "Categories", "Search", "Settings"],
  getCode: (t) => `import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, StatusBar, TextInput } from 'react-native';

const COLORS = { bg: '#0f172a', card: '#1e293b', primary: '#f59e0b', accent: '#fbbf24', text: '#f1f5f9', muted: '#64748b', danger: '#ef4444' };
const CATEGORIES = ['Personal', 'Work', 'Ideas', 'School', 'Finance', 'Health'];

type Note = { id: string; title: string; content: string; category: string; date: string; color: string };

export default function App() {
  const [notes, setNotes] = useState<Note[]>([
    { id: '1', title: 'Welcome!', content: 'Start writing your notes here.', category: 'Personal', date: 'Today', color: '#f59e0b' },
    { id: '2', title: 'Project Ideas', content: 'Brainstorming new app concepts...', category: 'Ideas', date: 'Yesterday', color: '#8b5cf6' },
  ]);
  const [selected, setSelected] = useState<Note | null>(null);
  const [filter, setFilter] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const filtered = filter ? notes.filter(n => n.category === filter) : notes;
  const colors = ['#f59e0b', '#3b82f6', '#22c55e', '#ef4444', '#8b5cf6', '#ec4899'];

  if (selected) return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}><TouchableOpacity onPress={() => { setSelected(null); }}><Text style={styles.backBtn}>← Notes</Text></TouchableOpacity></View>
      <TextInput style={styles.editTitle} value={editTitle || selected.title} onChangeText={setEditTitle} placeholderTextColor={COLORS.muted} />
      <TextInput style={styles.editContent} value={editContent || selected.content} onChangeText={setEditContent} placeholderTextColor={COLORS.muted} multiline />
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>${t}</Text>
      <FlatList horizontal showsHorizontalScrollIndicator={false} data={['All', ...CATEGORIES]} style={{ marginBottom: 16 }}
        renderItem={({ item }) => <TouchableOpacity style={[styles.catChip, filter === item || (item === 'All' && !filter) && styles.catActive]} onPress={() => setFilter(item === 'All' ? null : item)}><Text style={[styles.catText, (filter === item || (item === 'All' && !filter)) && styles.catTextActive]}>{item}</Text></TouchableOpacity>}
      />
      <FlatList data={filtered} keyExtractor={i => i.id} numColumns={2} columnWrapperStyle={{ gap: 10 }} renderItem={({ item, index }) => (
        <TouchableOpacity style={[styles.noteCard, { borderLeftColor: item.color }]} onPress={() => setSelected(item)}>
          <Text style={styles.noteTitle}>{item.title}</Text>
          <Text style={styles.noteContent} numberOfLines={3}>{item.content}</Text>
          <Text style={styles.noteDate}>{item.date}</Text>
        </TouchableOpacity>
      )} ListEmptyComponent={<Text style={styles.empty}>No notes yet</Text>} />
      <TouchableOpacity style={styles.addBtn} onPress={() => {
        const n: Note = { id: Date.now().toString(), title: 'New Note', content: '', category: 'Personal', date: 'Just now', color: colors[notes.length % colors.length] };
        setNotes([n, ...notes]); setSelected(n);
      }}><Text style={styles.addBtnText}>+</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingTop: 60, paddingHorizontal: 16 },
  header: { marginBottom: 16 },
  backBtn: { color: COLORS.primary, fontSize: 16, fontWeight: '600' },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.text, marginBottom: 16 },
  catChip: { paddingVertical: 6, paddingHorizontal: 16, borderRadius: 20, backgroundColor: COLORS.card, marginRight: 8 },
  catActive: { backgroundColor: COLORS.primary },
  catText: { color: COLORS.muted, fontSize: 13, fontWeight: '600' },
  catTextActive: { color: '#fff' },
  noteCard: { flex: 1, backgroundColor: COLORS.card, borderRadius: 14, padding: 14, marginBottom: 10, borderLeftWidth: 4 },
  noteTitle: { fontSize: 15, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
  noteContent: { fontSize: 13, color: COLORS.muted, lineHeight: 18, marginBottom: 8 },
  noteDate: { fontSize: 11, color: COLORS.muted },
  editTitle: { fontSize: 24, fontWeight: '700', color: COLORS.text, marginBottom: 16 },
  editContent: { fontSize: 15, color: COLORS.text, lineHeight: 22, flex: 1, textAlignVertical: 'top' },
  empty: { color: COLORS.muted, textAlign: 'center', marginTop: 60, fontSize: 15 },
  addBtn: { position: 'absolute', bottom: 24, right: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', elevation: 8, shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  addBtnText: { color: '#fff', fontSize: 30, fontWeight: '300' },
});`,
  techStack: ["React Native", "Expo", "TypeScript"],
};

const CALCULATOR: AppTemplate = {
  id: "calculator", name: "Calculator",
  keywords: ["calculator", "calc", "math", "calculate", "arithmetic", "numbers", "counting", "converter", "unit converter"],
  getScreens: (t) => ["Calculator"],
  getCode: (t) => `import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';

const COLORS = { bg: '#0f172a', display: '#0a0f1a', card: '#1e293b', primary: '#3b82f6', accent: '#60a5fa', text: '#f1f5f9', muted: '#64748b', operator: '#f59e0b', equals: '#22c55e', clear: '#ef4444' };

const BTNS = [
  ['C', '±', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '-'],
  ['1', '2', '3', '+'],
  ['0', '.', '⌫', '='],
];

export default function App() {
  const [display, setDisplay] = useState('0');
  const [memory, setMemory] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [reset, setReset] = useState(false);

  const press = (btn: string) => {
    if (btn === 'C') { setDisplay('0'); setMemory(null); setOp(null); }
    else if (btn === '±') setDisplay(String(-parseFloat(display)));
    else if (btn === '%') setDisplay(String(parseFloat(display) / 100));
    else if (btn === '⌫') setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
    else if (['+', '-', '×', '÷'].includes(btn)) {
      if (memory !== null && op) {
        const result = calculate(memory, parseFloat(display), op);
        setDisplay(String(result)); setMemory(result);
      } else setMemory(parseFloat(display));
      setOp(btn); setReset(true);
    }
    else if (btn === '=') {
      if (memory !== null && op) { setDisplay(String(calculate(memory, parseFloat(display), op))); setMemory(null); setOp(null); }
    }
    else {
      if (display === '0' || reset) { setDisplay(btn); setReset(false); }
      else setDisplay(display + btn);
    }
  };

  const calculate = (a: number, b: number, operator: string) => {
    switch (operator) { case '+': return a + b; case '-': return a - b; case '×': return a * b; case '÷': return b !== 0 ? a / b : 0; default: return b; }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>${t}</Text>
      <View style={styles.display}><Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>{display}</Text></View>
      <View style={styles.grid}>
        {BTNS.flat().map(btn => (
          <TouchableOpacity key={btn} style={[styles.btn, btn === '=' && styles.equalsBtn, ['+', '-', '×', '÷'].includes(btn) && styles.opBtn, ['C', '±', '%'].includes(btn) && styles.clearBtn, btn === '⌫' && styles.clearBtn, (btn === '0' || btn === '.') && styles.zeroBtn]}
            onPress={() => press(btn)}>
            <Text style={[styles.btnText, ['+', '-', '×', '÷', '='].includes(btn) && { color: '#fff' }, btn === '=' && { color: '#fff' }]}>{btn}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.text, textAlign: 'center', paddingTop: 60, paddingBottom: 16 },
  display: { backgroundColor: COLORS.display, padding: 24, marginHorizontal: 16, borderRadius: 16, marginBottom: 20, minHeight: 100, justifyContent: 'flex-end' },
  displayText: { color: COLORS.text, fontSize: 48, fontWeight: '300', textAlign: 'right' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: 8, gap: 8 },
  btn: { width: '22%', aspectRatio: 1.3, borderRadius: 16, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center', margin: '1%' },
  opBtn: { backgroundColor: COLORS.operator },
  equalsBtn: { backgroundColor: COLORS.equals },
  clearBtn: { backgroundColor: 'rgba(239,68,68,.2)' },
  zeroBtn: { width: '48%' },
  btnText: { fontSize: 28, color: COLORS.text, fontWeight: '500' },
});`,
  techStack: ["React Native", "Expo", "TypeScript"],
};

const EXPENSE: AppTemplate = {
  id: "expense", name: "Expense Tracker",
  keywords: ["expense", "budget", "finance", "money", "spending", "tracker", "cost", "bill", "savings", "income", "transaction", "wallet", "payment"],
  getScreens: (t) => ["Dashboard", "Add Expense", "Reports", "Budgets", "Settings"],
  getCode: (t) => `import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, StatusBar, TextInput, ScrollView } from 'react-native';

const COLORS = { bg: '#0f172a', card: '#1e293b', primary: '#22c55e', danger: '#ef4444', accent: '#f59e0b', text: '#f1f5f9', muted: '#64748b', purple: '#8b5cf6', pink: '#ec4899' };
const CATS = [
  { name: 'Food', icon: '🍕', color: '#f59e0b' }, { name: 'Transport', icon: '🚗', color: '#3b82f6' },
  { name: 'Shopping', icon: '🛍️', color: '#ec4899' }, { name: 'Bills', icon: '📄', color: '#ef4444' },
  { name: 'Entertainment', icon: '🎬', color: '#8b5cf6' }, { name: 'Health', icon: '💊', color: '#22c55e' },
];
type Tx = { id: string; desc: string; amount: number; category: string; date: string; type: 'expense' | 'income' };

export default function App() {
  const [txs, setTxs] = useState<Tx[]>([
    { id: '1', desc: 'Grocery shopping', amount: 54.99, category: 'Food', date: 'Today', type: 'expense' },
    { id: '2', desc: 'Salary', amount: 3500, category: 'Income', date: 'Today', type: 'income' },
    { id: '3', desc: 'Uber ride', amount: 12.50, category: 'Transport', date: 'Yesterday', type: 'expense' },
  ]);
  const [showAdd, setShowAdd] = useState(false);
  const [desc, setDesc] = useState(''); const [amt, setAmt] = useState(''); const [cat, setCat] = useState('Food');

  const totalIncome = txs.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0);
  const totalExpense = txs.filter(t => t.type === 'expense').reduce((a, t) => a + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const addTx = () => {
    if (!desc || !amt) return;
    setTxs([{ id: Date.now().toString(), desc, amount: parseFloat(amt), category: cat, date: 'Just now', type: 'expense' }, ...txs]);
    setDesc(''); setAmt('');
  };

  const getCatColor = (name: string) => CATS.find(c => c.name === name)?.color || COLORS.muted;
  const getCatIcon = (name: string) => name === 'Income' ? '💰' : CATS.find(c => c.name === name)?.icon || '📦';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>${t}</Text>
      {!showAdd ? (
        <>
          <View style={styles.balanceCard}>
            <Text style={styles.balanceLabel}>Balance</Text>
            <Text style={[styles.balanceAmount, { color: balance >= 0 ? COLORS.primary : COLORS.danger }]}>£{balance.toFixed(2)}</Text>
            <View style={styles.incExpRow}><View><Text style={styles.ieLabel}>Income</Text><Text style={[styles.ieAmount, { color: COLORS.primary }]}>+£{totalIncome.toFixed(0)}</Text></View><View><Text style={styles.ieLabel}>Expenses</Text><Text style={[styles.ieAmount, { color: COLORS.danger }]}>-£{totalExpense.toFixed(0)}</Text></View></View>
          </View>
          <FlatList data={txs} keyExtractor={i => i.id} style={{ flex: 1 }} renderItem={({ item }) => (
            <View style={styles.tx}><Text style={{ fontSize: 24, marginRight: 12 }}>{getCatIcon(item.category)}</Text><View style={{ flex: 1 }}><Text style={styles.txDesc}>{item.desc}</Text><Text style={styles.txDate}>{item.date}</Text></View><Text style={[styles.txAmount, { color: item.type === 'income' ? COLORS.primary : COLORS.danger }]}>{item.type === 'income' ? '+' : '-'}£{item.amount.toFixed(2)}</Text></View>
          )} />
          <TouchableOpacity style={styles.fab} onPress={() => setShowAdd(true)}><Text style={styles.fabText}>+</Text></TouchableOpacity>
        </>
      ) : (
        <View style={{ flex: 1 }}>
          <View style={styles.header}><TouchableOpacity onPress={() => setShowAdd(false)}><Text style={styles.backBtn}>← Back</Text></TouchableOpacity></View>
          <Text style={styles.sectionTitle}>Add Expense</Text>
          <TextInput style={styles.inp} value={desc} onChangeText={setDesc} placeholder="Description" placeholderTextColor={COLORS.muted} />
          <TextInput style={styles.inp} value={amt} onChangeText={setAmt} placeholder="Amount" placeholderTextColor={COLORS.muted} keyboardType="decimal-pad" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 16 }}>
            {CATS.map(c => <TouchableOpacity key={c.name} style={[styles.catBtn, cat === c.name && { borderColor: c.color, backgroundColor: c.color + '22' }]} onPress={() => setCat(c.name)}><Text style={{ fontSize: 24 }}>{c.icon}</Text><Text style={[styles.catLabel, cat === c.name && { color: c.color }]}>{c.name}</Text></TouchableOpacity>)}
          </ScrollView>
          <TouchableOpacity style={styles.saveBtn} onPress={addTx}><Text style={styles.saveText}>Add Transaction</Text></TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingTop: 60, paddingHorizontal: 16 },
  title: { fontSize: 26, fontWeight: '800', color: COLORS.text, marginBottom: 16, textAlign: 'center' },
  balanceCard: { backgroundColor: COLORS.card, borderRadius: 20, padding: 24, marginBottom: 20 },
  balanceLabel: { fontSize: 14, color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 1 },
  balanceAmount: { fontSize: 40, fontWeight: '800', marginVertical: 8 },
  incExpRow: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,.05)', paddingTop: 12 },
  ieLabel: { fontSize: 12, color: COLORS.muted }, ieAmount: { fontSize: 18, fontWeight: '700', marginTop: 2 },
  tx: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 14, padding: 14, marginBottom: 6 },
  txDesc: { fontSize: 14, fontWeight: '600', color: COLORS.text }, txDate: { fontSize: 12, color: COLORS.muted, marginTop: 1 },
  txAmount: { fontSize: 16, fontWeight: '700' },
  fab: { position: 'absolute', bottom: 20, right: 20, width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', elevation: 8, shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8 },
  fabText: { color: '#fff', fontSize: 30 },
  header: { marginBottom: 16 }, backBtn: { color: COLORS.primary, fontSize: 16, fontWeight: '600' },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: COLORS.text, marginBottom: 16 },
  inp: { backgroundColor: COLORS.card, color: COLORS.text, padding: 14, borderRadius: 12, fontSize: 15, marginBottom: 10 },
  catBtn: { alignItems: 'center', padding: 12, borderRadius: 14, backgroundColor: COLORS.card, marginRight: 10, minWidth: 70, borderWidth: 2, borderColor: 'transparent' },
  catLabel: { fontSize: 11, color: COLORS.muted, marginTop: 4 },
  saveBtn: { backgroundColor: COLORS.primary, padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 10 },
  saveText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});`,
  techStack: ["React Native", "Expo", "TypeScript"],
};

export const APP_TEMPLATES: AppTemplate[] = [
  TODO, CHAT, WEATHER, FITNESS, ECOMMERCE, MUSIC, SOCIAL, FOOD, NOTES, CALCULATOR, EXPENSE,
];

export function findAppTemplate(prompt: string): AppTemplate {
  const p = prompt.toLowerCase();
  let best: AppTemplate = APP_TEMPLATES[0];
  let bestScore = 0;
  for (const t of APP_TEMPLATES) {
    let score = 0;
    for (const kw of t.keywords) {
      if (p.includes(kw.toLowerCase())) score += 2;
      const idx = p.indexOf(kw.toLowerCase());
      if (idx >= 0 && idx < 15) score += 3;
    }
    if (score > bestScore) { bestScore = score; best = t; }
  }
  return best;
}
