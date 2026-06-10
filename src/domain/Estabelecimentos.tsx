import Categoria from "./Categorias.tsx";

export default interface Estabelecimento {
    id: BigInteger;
    nome: string;
    categoria?: Categoria[] | string;
    categorias?: Categoria[];
    avaliacao: number;
    descricao: string;
    endereco: string;
    latitude: any;
    longitude: any;
    telefone: string;
    email: string;
    mediaPreco: string;
    horarioFuncionamento: string;
    siteOficial: string;
    fotos: string[];
}