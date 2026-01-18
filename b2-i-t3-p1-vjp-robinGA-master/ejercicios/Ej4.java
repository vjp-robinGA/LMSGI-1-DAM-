package ut2.ejercicio32.importeusuario;

import java.util.Scanner;

/**
 * @author Robin
 */
public class UT2Ejercicio32ImporteUsuario {

    public static void main(String[] args) {
        
        int dinero, bill50, bill20, bill10, bill5, euro2, euro1;
        
        Scanner entrada = new Scanner (System.in);
        
        System.out.print("Indica una cantidad de dinero: ");
        dinero = entrada.nextInt();
        
        bill50 = dinero / 50;
        dinero = dinero % 50;
        
        bill20 = dinero / 20;
        dinero = dinero % 20;
        
        bill10 = dinero / 10;
        dinero = dinero % 10;
        
        bill5 = dinero / 5;
        dinero = dinero % 5;
        
        euro2 = dinero / 2;
        dinero = dinero % 2;
        
        euro1 = dinero;
        
        System.out.print( dinero + " Euros se descomponen en: \n"
                + bill50 + " Billetes de 50, \n" 
                + bill20 + " Billetes de 20, \n" 
                + bill10 + " Billetes de 10, \n" 
                + bill5 + " Billetes de 5, \n" 
                + euro2 + " Monedas de 2 Euros y \n" 
                + euro1 + " Monedas de 1 Euro.\n");
    }
    
}
