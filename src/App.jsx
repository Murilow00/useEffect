import styles from './App.module.css';
import { Exercicio1 } from './Exercicio1';
import { Exercicio2 } from './Exercicio2';
import { Exercicio3 } from './Exercicio3';

function App() {
    return (
        <div className={styles.container}>
            <h1>Exercícios de useEffect</h1>
            
            <section>
                <Exercicio1 />
            </section>
            
            <hr /> 
            
            <section>
                <Exercicio2 />
            </section>
            
            <hr />
            
            <section>
                <Exercicio3 />
            </section>
        </div>
    );
}

export default App;