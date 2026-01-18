package ut2.ejercicio16.billetes;

/**
 * @author Robin
 */
public class UT2Ejercicio16Billetes {

    public static void main(String[] args) {
        int dinero = 130, bill50, bill10;
        
        bill50 = dinero / 50; 
        dinero = dinero % 50;
        bill10 = dinero / 10; 
        
        System.out.println("130 euros hacen en total: " + bill50 + " billetes de 50 Euros y " + bill10 + " Billetes de 10 Euros");
    }
    
}
