export enum MOVIE_GENRES{
  ACAO = 28,
  AVENTURA = 12,
  ANIMACAO = 16,
  COMEDIA = 35,
  CRIME = 80,
  DOCUMENTARIO = 99,
  DRAMA = 18,
  FAMILIA = 10751,
  FANTASIA = 14,
  HISTORIA = 36,
  TERROR = 27,
  MISTERIO = 9648,
  ROMANCE = 10749,
  FICCAO_CIENTIFICA = 878
};


export enum TV_GENRES {
  ACAO = 10759,
  ANIMACAO = 16,
  COMEDIA = 35,
  CRIME = 80,
  DRAMA = 18,
  FAMILIA = 10751,
  INFANTIL = 10762,
  MISTERIO = 9648,
  NOTICIAS = 10763,
  FANTASIA = 10765,
  FICCAO_CIENTIFICA = 10765,
  DOCUMENTARIO = 99,
  REALITY_SHOW = 10764,
  NOVELA = 10766
}


export enum MOVIE_HOME_GENRES {
  ACAO = 28,
  COMEDIA = 35,
  SUSPENSE = 53,
  ANIMACAO = 16,
  FICCAO_CIENTIFICA = 878,
  TERROR = 27,
  ROMANCE = 10749
}

export enum TV_HOME_GENRES {
  ACAO_AVENTURA = 10759,
  COMEDIA = 35,
  CRIME = 80,
  FICCAO_CIENTIFICA = 10765,
  ANIMACAO = 16,
}



export const MEDIA_GENRES_FOR_ID: Record<number, string> = {
  28 : 'Ação',
  12 : 'Aventura',
  16 : 'Animação',
  35 : 'Comédia',
  80 : 'Crime',
  99 : 'Documentário',
  18 : 'Drama',
  10751 : 'Família',
  14 : 'Fantasia',
  36 : 'História',
  27 : 'Terror',
  53: 'Suspense',
  9648 : 'Mistério',
  10749 : 'Romance',
  878 : 'Ficção',
  10759 : 'Ação',
  10762 : 'Infantil',
  10763 : 'Notícias',
  10764 : 'Reality show',
  10765 : 'Fantasia',
  10766 : 'Novela',
}



