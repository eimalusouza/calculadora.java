package Java;
import java.util.InputMismatchException;
import java.util.Scanner;

public class Calculadora {

    static double lerNumero(Scanner sc, String mensagem) {
        while (true) {
            System.out.print(mensagem);
            try {
                return sc.nextDouble();
            } catch (InputMismatchException e) {
                System.out.println("Erro: digite um número válido (use vírgula ou ponto conforme seu sistema).");
                sc.next();
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int opcao;

        do {
            System.out.println("\n=== CALCULADORA ===");
            System.out.println("1. Somar");
            System.out.println("2. Subtrair");
            System.out.println("3. Multiplicar");
            System.out.println("4. Dividir");
            System.out.println("5. Sair");
            System.out.print("Escolha uma opção: ");

            try {
                opcao = sc.nextInt();
            } catch (InputMismatchException e) {
                System.out.println("Opção inválida. Digite um número de 1 a 5.");
                sc.next();
                opcao = 0;
                continue;
            }

            if (opcao >= 1 && opcao <= 4) {
                double a = lerNumero(sc, "Primeiro número: ");
                double b = lerNumero(sc, "Segundo número: ");

                switch (opcao) {
                    case 1 -> System.out.println("Resultado: " + (a + b));
                    case 2 -> System.out.println("Resultado: " + (a - b));
                    case 3 -> System.out.println("Resultado: " + (a * b));
                    case 4 -> {
                        if (b == 0) {
                            System.out.println("Erro: divisão por zero.");
                        } else {
                            System.out.println("Resultado: " + (a / b));
                        }
                    }
                }
            } else if (opcao != 5) {
                System.out.println("Opção inválida. Digite um número de 1 a 5.");
            }
        } while (opcao != 5);

        System.out.println("Calculadora encerrada.");
        sc.close();
    }
}
