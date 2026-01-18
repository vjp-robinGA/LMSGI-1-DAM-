package ut2.ejercicio24.notasusuario;

import java.util.Scanner;

/**
 * @author Robin
 */
public class UT2Ejercicio24NotasUsuario {

    public static void main(String[] args) {
        
        float Prog, LM, BBDD, ED, SI, FOL, Media, n = 0;
        
        Scanner entrada = new Scanner (System.in);
        
        System.out.print("Introduzca la nota de Programacion: " );
        Prog = entrada.nextFloat();
        n++;
                
        System.out.print("Inntroduzca la nota de Lenguaje de Marcas: ");
        LM = entrada.nextFloat();
        n++;
        
        System.out.print("Introduzca la nota de Bases de Datos: ");
        BBDD = entrada.nextFloat();
        n++;
        
        System.out.print("Introduzca la nota de Entornos de Desarrollo: ");
        ED = entrada.nextFloat();
        n++;
        
        System.out.print("Introduzca la nota de Sistemas Informaticos: ");
        SI = entrada.nextFloat();
        n++;
        
        System.out.print("Introduzca la nota de Formacion y Orientacion Laboral: ");
        FOL = entrada.nextFloat();
        n++;
        
        Media = (Prog + LM + BBDD + ED + SI + FOL) / n;
        
        System.out.println("Su nota media del curso es: " + Media);
        
    }
    
}
