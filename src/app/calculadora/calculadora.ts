import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {
  num1 : number = 0
  num2 : number = 0
  resultCalc = 0

  somaNumero(){
    this.resultCalc = this.num1 + this.num2
  }

  subtracaoNumeros(){
     this.resultCalc =  this.num1 - this.num2
  }

  multiplicacaoNumeros(){
     this.resultCalc =  this.num1 * this.num2
  }

  divisaoNumeros(){
    if ((this.num1 > 0) && (this.num2 > 0)){
       this.resultCalc =  this.num1 / this.num2
    }else{
      alert("NÃO É PERMITIDO DIVISÃO POR ZERO!")
    }
  }
  
  limpar(){
    console.log('Botão limpar clicado');
    this.num1 = 0
    this.num2 = 0
    this.resultCalc = 0
  }

}
