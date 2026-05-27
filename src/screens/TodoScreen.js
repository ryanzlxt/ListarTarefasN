import { useState } from "react";
import { TouchableOpacity, View, StyleSheet, FlatList, Text, TextInput } from "react-native";

export default function TodoScreen({navigation}) {

    const [task, setTask] = useState('');

    const handleAddTask = () => {
        console.log('Tarefa adicionada:',task);

        if (task.trim() === '') 
            return;
        
        // Criar um novo objeto de tarefa
        const newTask = {
            id: Date.now().toString(), // Gerar um ID único com base no timestamp
            text: task, // O texto da tarefa é o valor do input
            completed: false, // Inicialmente, a tarefa não está concluída
        };

        // Adicionar a nova tarefa à lista de tarefas
            setTasklist([...tasklist, newTask]);

        // Limpar o input após adicionar a tarefa
        setTask('');
    }

    const handleDeleteTask = (id) => {
        console.log(id)
        alert('Tarefa excluída')

        const filteredTasks = tasklist.filter(item => item.id !== id)

        setTasklist(filteredTasks)


    const handleToggleTask = () => {


        const AtualizarTarefas = tasklist.map(item =>  )
        
    }
    }

    // Lista de tarefas fixa para renderizar
    const [tasklist, setTasklist] = useState([
//   { id: 1, text: 'Aprender React Native', completed: false },
//         { id: 2, text: 'Desenvolver aplicativo', completed: true },
//         { id: 3, text: 'Estudar Redux', completed: true },
//         { id: 4, text: 'Implementar autenticação', completed: true },
        // { id: 5, text: 'Testar funcionalidades', completed: true },
        // { id: 6, text: 'Publicar aplicativo', completed: true },
        // { id: 7, text: 'Manter e atualizar', completed: true },
        // { id: 8, text: 'Adicionar novas funcionalidades', completed: true },
        // { id: 9, text: 'Corrigir bugs', completed: true },
        // { id: 10, text: 'Receber feedback dos usuários', completed: true },
        // { id: 11, text: 'Melhorar a performance', completed: true },
        // { id: 12, text: 'Atualizar dependências', completed: true },
        // { id: 13, text: 'Documentar o código', completed: true },
        // { id: 14, text: 'Criar testes unitários', completed: true },
        // { id: 15, text: 'Configurar CI/CD', completed: true },
        // { id: 16, text: 'Participar de code reviews', completed: true },
        // { id: 17, text: 'Aprender novas tecnologias', completed: true },
        // { id: 18, text: 'Colaborar com a equipe', completed: true },
        // { id: 19, text: 'Planejar sprints', completed: true },
        // { id: 20, text: 'Gerenciar backlog', completed: true },
    ]);
    // funçao apenas visual para renderizar cada item
    const renderTodoItem = ({ item }) => (
        <View style={styles.taskContainer}>
            <TouchableOpacity style={styles.taskTextContainer}>
                <View style={[styles.circle, item.completed && styles.circleCompleted]} onPress={() => handleToggleTask}>

                    {item.completed && (
                        
                        <Text style={styles.checkMark}>✓</Text>)}


                </View>

                <Text style={[styles.taskText, item.completed && styles.taskTextCompleted]}>

                    {item.text}

                </Text>

            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={() => handleDeleteTask(item.id)}>
                <Text style={styles.deleteText}>Excluir</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.HeaderContainer}>
                <Text style={styles.title}>Minhas Tarefas</Text>
                <Text style={styles.subtitle}>1 pendentes</Text>
            </View>
            <FlatList
                data={tasklist}
                renderItem={renderTodoItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContainer}

                ListEmptyComponent={
                        <Text style={styles.emptyText}>Nenhuma tarefa encontrada</Text>
                }

            />

            <View style={styles.inputContainer}>
                <TextInput style={styles.input}
                 placeholder="Nova Tarefa"
                 value={task}
                 onChangeText={setTask}
                 placeholderTextColor='#999' />
                <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
                    <Text style={styles.plus}>+</Text>
                </TouchableOpacity>

            </View>
        </View>
    )

}


const styles = StyleSheet.create({

    // Estilos para o container da lista
    taskContainer: {
        padding: 16,
        borderRadius: 12,
        backgroundColor: '#ffffff',
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },

    // Estilos para o container do texto da tarefa
    taskTextContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },

    circle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#ffffffff',
        borderColor: '#0066cc',
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },

    circleCompleted: {
        backgroundColor: '#0066cc',
        
    },

    // Estilos para o texto da tarefa e o símbolo de check
    checkMark: {
        color: '#fff',
        fontSize: 13,
        fontWeight: 'bold',
    },


    taskText: {
        fontSize: 16,
        color: '#333',
    },

    // Estilos para o texto do botão de exclusão
    deleteButton: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: '#dc3545',
    },


    deleteText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },

    // Estilos para o container principal
    container: {
        flex: 1,
        marginTop: 24,
        justifyContent: 'center',
        paddingHorizontal: 24
    },

    // Estilos para o cabeçalho
    HeaderContainer: {
        padding: 5,
        backgroundColor: '#777777ff',
        marginBottom: 24,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3
    },

    // Estilos para o título e subtítulo
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#1a1c1e',

    },
    subtitle: {
        fontSize: 16,
        color: '#ffffffff'
    },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        marginBottom: 20,

    },
    input: {
        flex: 1,
        height: 50,
        borderColor: '#d0d5dd',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#1a1c1e',
        backgroundColor: '#f9fafb',
        marginRight: 12,
    },
    addButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#0066cc',
        justifyContent: 'center',
        alignItems: 'center',
    },
    plus: {
        color: '#fff',
        fontSize: 24,
    },

    taskTextCompleted: {
        textDecorationLine: 'line-through',
        color: '#999',
    },
    listContainer: {
        paddingBottom: 20,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
        textAlign: 'center',
        marginTop: 20,
        padding: 20,
    },





});

