// src/data/concepts.js

export const concepts = [
  {
    id: 'components',
    key: 'components',
    title: 'Componentes',
    type: 'component',
    color: '#3B82F6',
    description: 'Peças reutilizáveis que montam a interface.',
    detail:
      'Componentes são como blocos de LEGO da sua interface. Você cria pequenos pedaços (botões, cards, listas) e combina em telas maiores. Em React Native usamos componentes funcionais com JSX.',
    exampleCode: `function Hello() {
  return (
    <Text>Olá, React Native!</Text>
  );
}

// Uso:
<Hello />`,
  },
  {
    id: 'props',
    key: 'props',
    title: 'Props',
    type: 'props',
    color: '#8B5CF6',
    description: 'Dados que entram em um componente.',
    detail:
      'Props são valores que você passa para um componente. Elas funcionam como parâmetros de função, permitindo que o mesmo componente se comporte de maneira diferente dependendo dos dados recebidos.',
    exampleCode: `function Hello({ name }) {
  return <Text>Olá, {name}!</Text>;
}

// Uso:
<Hello name="Ramos" />`,
  },
  {
    id: 'state',
    key: 'state',
    title: 'State',
    type: 'state',
    color: '#22C55E',
    description: 'O que muda ao longo do tempo.',
    detail:
      'State guarda informações que podem mudar enquanto o app está rodando (contador, texto digitado, etc). Quando o state muda, o React re-renderiza o componente para refletir o novo valor.',
    exampleCode: `const [count, setCount] = useState(0);

return (
  <View>
    <Text>Cliques: {count}</Text>
    <Button title="Somar" onPress={() => setCount(count + 1)} />
  </View>
);`,
  },
  {
    id: 'hooks',
    key: 'hooks',
    title: 'Hooks',
    type: 'hook',
    color: '#F97316',
    description: 'Conectam lógica à interface.',
    detail:
      'Hooks são funções especiais que permitem usar recursos do React (state, efeitos, contexto) em componentes funcionais. Os principais são useState e useEffect.',
    exampleCode: `const [online, setOnline] = useState(false);

useEffect(() => {
  const timer = setTimeout(() => {
    setOnline(true);
  }, 2000);

  return () => clearTimeout(timer);
}, []);`,
  },
  {
    id: 'styles',
    key: 'styles',
    title: 'Estilos & Layout',
    type: 'style',
    color: '#EC4899',
    description: 'Controle visual usando StyleSheet e Flexbox.',
    detail:
      'Em React Native usamos objetos JavaScript para definir estilos (cores, tamanhos, margens) e Flexbox para organizar os elementos na tela. É parecido com CSS, mas com sintaxe em camelCase.',
    exampleCode: `const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#E5E7EB',
    fontSize: 24,
    fontWeight: 'bold',
  },
});`,
  },
  {
    id: 'navigation',
    key: 'navigation',
    title: 'Navegação',
    type: 'navigation',
    color: '#06B6D4',
    description: 'Ir de uma tela para outra.',
    detail:
      'Para navegar entre telas usamos bibliotecas como React Navigation. Geralmente temos um Stack com telas e usamos navigation.navigate para trocar de tela e passar parâmetros.',
    exampleCode: `// Dentro de um componente de tela:
const navigation = useNavigation();

return (
  <Button
    title="Ir para detalhes"
    onPress={() => navigation.navigate('Detalhes', { id: 1 })}
  />
);`,
  },
];