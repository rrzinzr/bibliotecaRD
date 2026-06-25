import { StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>

        
        <ThemedText style={styles.title}>
          🎓 Portal do Aluno
        </ThemedText>

       
        <ThemedView style={styles.card}>
          <Image
            source={require('@/assets/images/estudante.png')}
            style={styles.image}
          />

          <ThemedText style={styles.name}>
            José Arcangelo Da Silva
          </ThemedText>
        </ThemedView>

       
        <ThemedView style={styles.card}>
          <ThemedText style={styles.sectionTitle}>
            📚 Dados Acadêmicos
          </ThemedText>

          <ThemedText style={styles.info}>
            Matrícula: 2026.IMN.TMNC0021
          </ThemedText>

          <ThemedText style={styles.info}>
            Curso: Informática
          </ThemedText>

          <ThemedText style={styles.info}>
            Coeficiente: 7.9
          </ThemedText>
        </ThemedView>

       
        <ThemedView style={styles.statusCard}>
          <ThemedText style={styles.statusText}>
             98% Frequêcia {"\n"}
            
            ✅ Aluno Regular
          </ThemedText>
        </ThemedView>

      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF4FF', 
  },

  safeArea: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#0D47A1', 
    marginBottom: 20,
  },

  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,

    elevation: 6,
  },

  image: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: '#42A5F5',
    marginBottom: 15,
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1565C0',
    textAlign: 'center',
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0D47A1',
    marginBottom: 15,
  },

  info: {
    fontSize: 18,
    color: '#333333',
    marginBottom: 10,
  },

  statusCard: {
    backgroundColor: '#C8E6C9', 
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 15,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },

  statusText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
});