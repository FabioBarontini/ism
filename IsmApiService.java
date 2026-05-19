public interface IsmApiService {
    
    @POST("api/aggiornamento")
    Call<ResponseBody> inviaAggiornamento(@Body AggiornamentoGiornaliero dati);

    @GET("api/indice/{id}")
    Call<IsmRisposta> getIndiceSopravvivenza(@Path("id") int idUtente);

    @GET("api/statistiche")
    Call<StatisticheClasse> getStatistiche();

    @POST("api/messaggi")
    Call<Messaggio> pubblicaMessaggio(@Body Messaggio messaggio);

    @GET("api/messaggi")
    Call<List<Messaggio>> getMessaggi();
}