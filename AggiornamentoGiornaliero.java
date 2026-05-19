public class AggiornamentoGiornaliero {
    public int id_utente;
    public int ore_sonno;
    public int livello_energia;
    public int stress;
    public int ansia;
    public int numero_caffe;
    public int ore_studio;
    public int crisi_esistenziali;
    
    public AggiornamentoGiornaliero(int id_utente, int ore_sonno, int livello_energia, int stress, int ansia, int numero_caffe, int ore_studio, int crisi_esistenziali) {
        this.id_utente = id_utente;
        this.ore_sonno = ore_sonno;
        this.livello_energia = livello_energia;
        this.stress = stress;
        this.ansia = ansia;
        this.numero_caffe = numero_caffe;
        this.ore_studio = ore_studio;
        this.crisi_esistenziali = crisi_esistenziali;
    }
}