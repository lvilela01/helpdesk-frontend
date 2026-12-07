import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Select } from "../components/Select";
import { Textarea } from "../components/Textarea";

import { useState } from "react";
import { CATEGORIES, CATEGORIES_KEYS } from "../utils/categories";

export function ClientTicketsNew() {
  const [isLoading, setIsLoading] = useState(false);
  const [category, setCategory] = useState("");

  return (
    <div className="mx-auto w-full max-w-200 max-h-128.5">
      <h1 className="text-2xl text-blue-dark font-bold leading-[1.4] mb-6">
        Novo chamado
      </h1>

      <div className="w-full flex flex-col lg:flex-row gap-6 mx-auto lg:items-start">
        <form className="w-full lg:max-w-120 lg:min-h-114 border border-gray-500 rounded-[10px] p-8">
          <h2 className="text-base text-gray-200 leading-[1.4] font-bold mb-1">
            Informações
          </h2>
          <p className="text-xs text-gray-300 mb-6">
            Configure os dias e horários em que você está disponível para
            atender chamados
          </p>

          <div className="flex flex-col gap-4 h-full lg:max-h-114">
            <Input
              required
              legend="Título"
              placeholder="Digite um título para o chamado"
            />
            <Textarea
              required
              legend="Descrição"
              placeholder="Descreva o que está acontecendo"
            />
            <Select
              required
              legend="Categoria de Serviço"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES_KEYS.map((category) => (
                <option key={category} value={category}>
                  {CATEGORIES[category].name}
                </option>
              ))}
            </Select>
          </div>
        </form>

        <aside className="w-full lg:flex-1 border border-gray-500 p-6 rounded-[10px] flex flex-col gap-6">
          <div>
            <h2 className="text-base text-gray-200 leading-[1.4] font-bold">
              Resumo
            </h2>
            <p className="text-sm text-gray-200 leading-[1.4]">
              Valores e detalhes
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-300">Categoria de Serviço</p>
            <h3 className="text-base text-gray-200 leading-[1.4]">
              Erro de rede
            </h3>
          </div>

          <p className="text-xs text-gray-300">
            O chamado será automaticamente atribuído a um técnico disponível
          </p>

          <Button type="submit" isLoading={isLoading}>
            Criar chamado
          </Button>
        </aside>
      </div>
    </div>
  );
}
