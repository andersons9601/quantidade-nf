import { useEffect, useRef } from 'react';

export function useClickOutside(callback) {
    // Cria a referência
    const ref = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            //Se o clique foi fora do elemento referenciado, chama o callback
            if (ref.current && !ref.current.contains(event.target)) {
                callback();
            }
        }
        //Adiciona o ouvinte no documento inteiro
        document.addEventListener('mousedown', handleClickOutside);

        //Limpa o ouvinte quando o elemento sumir
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [callback]);

    //Retorna a referência para o componente usar
    return ref;
}