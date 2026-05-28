import Categoria from "./Categorias.tsx";

export default interface Estabelecimento {
    id: BigInteger;
    nome: string;
    categorias: Categoria[];
    avaliacao: 0.0;
    descricao: string;
    endereco: string;
    latitude: any;
    longitude: any;
    fotos: string[];
}