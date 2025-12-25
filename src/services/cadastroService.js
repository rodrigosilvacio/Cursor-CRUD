import { supabase } from '@/lib/supabase'

/**
 * Serviço para gerenciar cadastros no Supabase
 */

/**
 * Busca todos os cadastros
 * @returns {Promise<Array>} Lista de cadastros
 */
export async function buscarCadastros() {
  try {
    const { data, error } = await supabase
      .from('cadastros')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Erro ao buscar cadastros:', error)
    return { data: null, error }
  }
}

/**
 * Cria um novo cadastro
 * @param {Object} cadastro - Dados do cadastro { nome, telefone }
 * @returns {Promise<Object>} Cadastro criado
 */
export async function criarCadastro(cadastro) {
  try {
    const { data, error } = await supabase
      .from('cadastros')
      .insert([
        {
          nome: cadastro.nome,
          telefone: cadastro.telefone,
        },
      ])
      .select()
      .single()

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Erro ao criar cadastro:', error)
    return { data: null, error }
  }
}

/**
 * Atualiza um cadastro existente
 * @param {number} id - ID do cadastro
 * @param {Object} dados - Dados para atualizar { nome?, telefone? }
 * @returns {Promise<Object>} Cadastro atualizado
 */
export async function atualizarCadastro(id, dados) {
  try {
    const { data, error } = await supabase
      .from('cadastros')
      .update(dados)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Erro ao atualizar cadastro:', error)
    return { data: null, error }
  }
}

/**
 * Deleta um cadastro
 * @param {number} id - ID do cadastro
 * @returns {Promise<Object>} Resultado da operação
 */
export async function deletarCadastro(id) {
  try {
    const { error } = await supabase
      .from('cadastros')
      .delete()
      .eq('id', id)

    if (error) throw error
    return { error: null }
  } catch (error) {
    console.error('Erro ao deletar cadastro:', error)
    return { error }
  }
}

/**
 * Busca um cadastro por ID
 * @param {number} id - ID do cadastro
 * @returns {Promise<Object>} Cadastro encontrado
 */
export async function buscarCadastroPorId(id) {
  try {
    const { data, error } = await supabase
      .from('cadastros')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Erro ao buscar cadastro:', error)
    return { data: null, error }
  }
}

