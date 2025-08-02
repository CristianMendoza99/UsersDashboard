import axios from "axios";

const endpointBase = `api`;
/**
 * Esta función permite consultar listado de usuarios random en api pública.
 */
export const getUserList = async (page,results) => {
   try {
      const PATH_BRAND = `${process.env.REACT_APP_API_USERS+endpointBase}/?page=${page}&&results=${results}`;
      const { status, data } = await axios.get(PATH_BRAND);
      if (!status.toString().startsWith('20')) throw new Error(`Error al consultar los usuarios.`);
      return data;
   } catch (e) {
      console.error(e?.message ?? { error: e });
      return null;
   }
};