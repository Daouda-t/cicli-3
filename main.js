let scelta;

do{
scelta = Number(prompt('Inserisci un numero corrispondente alla bevanda desiderata 1 - acqua, 2 - coca cola, 3 -aranciata'));

     switch(scelta) {
         case 1:
             console.log('e stata selezionata acqua');
             break;
         case 2:
             console.log('e stata selezionata coca cola');
             break;
         case 3:
             console.log('e stata selezionata aranciata');
             break;
         default:
             console.log('la Scelta inserrita non valida');
     }

    }while(scelta < 1 || scelta > 3);
