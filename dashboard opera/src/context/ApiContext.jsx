import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useEffect,
} from "react";

import ApiReducer from "../reducer/ApiReducer";

const AppContext = createContext();

const initialState = {
  // loading & error
  isLoading: false,
  isError: false,

  // Address Module
  district: [],
  upazila: [],

  // Home module
  home: [],
  unpaginate_home: [],
  banner: [],
  unpaginate_banner: [],
  feature: [],
  unpaginate_feature: [],

  // Book module
  category: [],
  unpaginate_category: [],
  unit_type: [],
  unpaginate_unit_type: [],
  book: [],
  unpaginate_book: [],

  // Author module
  authors: [],
  unpaginate_authors: [],

  // Blog Module
  blog: [],
  unpaginate_blog: [],

  // Opera Module
  opera_section: {},
  unpaginate_opera_section: {},
  count: [],
  unpaginate_count: [],
  writter_chirkut: [],
  unpaginate_writter_chirkut: [],
  opera_clients: [],
  unpaginate_opera_clients: [],

  // Contact Module
  contact: [],
  unpaginate_contact: [],

  // Settings Module
  client: [],
  unpaginate_client: [],

  general_settings: {},
  unpaginate_general_settings: {},

  // User / Customer module
  all_users: [],
  unpaginate_all_users: [],
  c_user: {},
};

const ApiContext = ({ children }) => {
  const [state, dispatch] = useReducer(ApiReducer, initialState);

  // all urls
  const urls = {
    // Address Module
    district: `${process.env.REACT_APP_BASE_URL}/address_api/districts/`,
    upazila: `${process.env.REACT_APP_BASE_URL}/address_api/upazilas/`,

    // Home module
    home: `${process.env.REACT_APP_BASE_URL}/home_api/home/`,
    unpaginate_home: `${process.env.REACT_APP_BASE_URL}/home_api/unpaginate_home/`,
    banner: `${process.env.REACT_APP_BASE_URL}/home_api/banner/`,
    unpaginate_banner: `${process.env.REACT_APP_BASE_URL}/home_api/unpaginate_banner/`,
    feature: `${process.env.REACT_APP_BASE_URL}/home_api/feature/`,
    unpaginate_feature: `${process.env.REACT_APP_BASE_URL}/home_api/unpaginate_feature/`,

    // Product/Book module
    category: `${process.env.REACT_APP_BASE_URL}/book_api/category/`,
    unpaginateCategory: `${process.env.REACT_APP_BASE_URL}/book_api/unpaginate_category/`,
    unitType: `${process.env.REACT_APP_BASE_URL}/book_api/unit_type/`,
    unpaginateUnitType: `${process.env.REACT_APP_BASE_URL}/book_api/unpaginate_unit_type/`,
    book: `${process.env.REACT_APP_BASE_URL}/book_api/book/`,
    unpaginateBook: `${process.env.REACT_APP_BASE_URL}/book_api/unpaginate_book/`,

    // Author module
    authors: `${process.env.REACT_APP_BASE_URL}/author_api/author/`,
    unpaginateAuthors: `${process.env.REACT_APP_BASE_URL}/author_api/unpaginate_author/`,

    // Opera Module
    operaSection: `${process.env.REACT_APP_BASE_URL}/opera_api/opera_section/1/`,
    unpaginateOperaSection: `${process.env.REACT_APP_BASE_URL}/unpaginate_opera_section/1/`,
    count: `${process.env.REACT_APP_BASE_URL}/opera_api/count_opera/`,
    unpaginateCount: `${process.env.REACT_APP_BASE_URL}/opera_api/unpaginate_count_opera/`,
    writterChirkut: `${process.env.REACT_APP_BASE_URL}/opera_api/writter_chirkut/`,
    unpaginateWritterChirkut: `${process.env.REACT_APP_BASE_URL}/opera_api/unpaginate_writter_chirkut/`,
    operaClients: `${process.env.REACT_APP_BASE_URL}/opera_api/opera_clients/`,
    unpaginateOperaClients: `${process.env.REACT_APP_BASE_URL}/opera_api/unpaginate_opera_clients/`,

    // Blog Module
    blog: `${process.env.REACT_APP_BASE_URL}/blog_api/blog/`,
    unpaginateBlog: `${process.env.REACT_APP_BASE_URL}/blog_api/unpaginate_blog/`,

    // Contact Module
    contact: `${process.env.REACT_APP_BASE_URL}/contact_api/contact/`,
    unpaginateContact: `${process.env.REACT_APP_BASE_URL}/contact_api/unpaginate_contact/`,

    // Settings module
    client: `${process.env.REACT_APP_BASE_URL}/settings_api/client/`,
    unpaginateClient: `${process.env.REACT_APP_BASE_URL}/settings_api/unpaginate_client/`,

    generalSettings: `${process.env.REACT_APP_BASE_URL}/settings_api/general_settings/1/`,
    unpaginateGeneralSettings: `${process.env.REACT_APP_BASE_URL}/settings_api/unpaginate_general_settings/1/`,

    // User / Customer module
    allUsers: `${process.env.REACT_APP_BASE_URL}/custom_user/all_users/`,
    unpaginateAllUsers: `${process.env.REACT_APP_BASE_URL}/custom_user/all_users/`,
    // currentUser: `${process.env.REACT_APP_BASE_URL}/custom_user/`,
    currentUser: `${process.env.REACT_APP_BASE_URL}/custom_user/current_user/`,
  };

  // Fetch data function with useCallback
  const fetchData = useCallback(async (url, actionType) => {
    dispatch({ type: "SET_LOADING" });
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Network response was not ok.");
      }
      const result = await response.json();
      dispatch({ type: actionType, payload: result });
    } catch (error) {
      console.error(`Error fetching data from ${url}:`, error);
      dispatch({ type: "API_ERROR" });
    }
  }, []);

  // const fetchData = useCallback(async (url, actionType) => {
  //   dispatch({ type: "SET_LOADING" });

  //   try {
  //     const response = await axios.get(url);

  //     // axios automatically returns parsed data
  //     dispatch({ type: actionType, payload: response.data });
  //   } catch (error) {
  //     console.error(`Error fetching data from ${url}:`, error);
  //     dispatch({ type: "API_ERROR" });
  //   }
  // }, []);

  // Memoize all fetch functions using useCallback
  // Address module

  const fetchDistrict = useCallback(
    () => fetchData(urls.district, "SET_API_DISTRICT"),
    [fetchData, urls.district],
  );

  const fetchUpazila = useCallback(
    () => fetchData(urls.upazila, "SET_API_UNPAGINATE_UPAZILA"),
    [fetchData, urls.upazila],
  );

  // Home module
  const fetchHome = useCallback(
    () => fetchData(urls.home, "SET_API_HOME"),
    [fetchData, urls.home],
  );
  const fetchUnpaginateHome = useCallback(
    () => fetchData(urls.unpaginate_home, "SET_API_UNPAGINATE_HOME"),
    [fetchData, urls.unpaginate_home],
  );

  const fetchBanner = useCallback(
    () => fetchData(urls.banner, "SET_API_BANNER"),
    [fetchData, urls.banner],
  );
  const fetchUnpaginateBanner = useCallback(
    () => fetchData(urls.unpaginate_banner, "SET_API_UNPAGINATE_BANNER"),
    [fetchData, urls.unpaginate_banner],
  );

  const fetchFeature = useCallback(
    () => fetchData(urls.feature, "SET_API_FEATURE"),
    [fetchData, urls.feature],
  );
  const fetchUnpaginateFeature = useCallback(
    () => fetchData(urls.unpaginate_feature, "SET_API_UNPAGINATE_FEATURE"),
    [fetchData, urls.unpaginate_feature],
  );

  // Book module
  const fetchCategory = useCallback(
    () => fetchData(urls.category, "SET_API_CATEGORY"),
    [fetchData, urls.category],
  );
  const fetchUnpaginateCategory = useCallback(
    () => fetchData(urls.unpaginateCategory, "SET_API_UNPAGINATE_CATEGORY"),
    [fetchData, urls.unpaginateCategory],
  );

  const fetchUnitType = useCallback(
    () => fetchData(urls.unitType, "SET_API_UNIT_TYPE"),
    [fetchData, urls.unitType],
  );
  const fetchUnpaginateUnitType = useCallback(
    () => fetchData(urls.unpaginateUnitType, "SET_API_UNPAGINATE_UNIT_TYPE"),
    [fetchData, urls.unpaginateUnitType],
  );

  // const fetchBook = useCallback(
  //   () => fetchData(urls.book, "SET_API_BOOk"),
  //   [fetchData, urls.book],
  // );
  const fetchBook = useCallback(
    () => fetchData(urls.book, "SET_API_BOOK"),
    [fetchData, urls.book],
  );
  const fetchUnpaginateBook = useCallback(
    () => fetchData(urls.unpaginateBook, "SET_API_UNPAGINATE_BOOk"),
    [fetchData, urls.unpaginateBook],
  );

  // Author module
  const fetchAuthors = useCallback(
    () => fetchData(urls.authors, "SET_API_AUTHORS"),
    [fetchData, urls.authors],
  );
  const fetchUnpaginateAuthors = useCallback(
    () => fetchData(urls.unpaginateAuthors, "SET_API_UNPAGINATE_AUTHORS"),
    [fetchData, urls.unpaginateAuthors],
  );

  // Opera Module
  const fetchOperaSection = useCallback(
    () => fetchData(urls.operaSection, "SET_API_OPERA_SECTION"),
    [fetchData, urls.operaSection],
  );
  const fetchUnpaginateOperaSection = useCallback(
    () =>
      fetchData(
        urls.unpaginateOperaSection,
        "SET_API_UNPAGINATE_OPERA_SECTION",
      ),
    [fetchData, urls.unpaginateOperaSection],
  );

  const fetchCount = useCallback(
    () => fetchData(urls.count, "SET_API_COUNT"),
    [fetchData, urls.count],
  );
  const fetchUnpaginateCount = useCallback(
    () => fetchData(urls.unpaginateCount, "SET_API_UNPAGINATE_COUNT"),
    [fetchData, urls.unpaginateCount],
  );

  const fetchWritterChirkut = useCallback(
    () => fetchData(urls.writterChirkut, "SET_API_WRITTER_CHIRKUT"),
    [fetchData, urls.writterChirkut],
  );
  const fetchUnpaginateWritterChirkut = useCallback(
    () =>
      fetchData(
        urls.unpaginateWritterChirkut,
        "SET_API_UNPAGINATE_WRITTER_CHIRKUT",
      ),
    [fetchData, urls.unpaginateWritterChirkut],
  );

  const fetchOperaClients = useCallback(
    () => fetchData(urls.operaClients, "SET_API_OPERA_CLIENTS"),
    [fetchData, urls.operaClients],
  );
  const fetchUnpaginateOperaClients = useCallback(
    () =>
      fetchData(
        urls.unpaginateOperaClients,
        "SET_API_UNPAGINATE_OPERA_CLIENTS",
      ),
    [fetchData, urls.unpaginateOperaClients],
  );

  // Blog Module
  const fetchBlog = useCallback(
    () => fetchData(urls.blog, "SET_API_BLOG"),
    [fetchData, urls.blog],
  );
  const fetchUnpaginateBlog = useCallback(
    () => fetchData(urls.unpaginateBlog, "SET_API_UNPAGINATE_BLOG"),
    [fetchData, urls.unpaginateBlog],
  );

  // Contact Module
  const fetchContact = useCallback(
    () => fetchData(urls.contact, "SET_API_CONTACT"),
    [fetchData, urls.contact],
  );
  const fetchUnpaginateContact = useCallback(
    () => fetchData(urls.unpaginateContact, "SET_API_UNPAGINATE_CONTACT"),
    [fetchData, urls.unpaginateContact],
  );

  // Settings Module
  const fetchClient = useCallback(
    () => fetchData(urls.client, "SET_API_CLIENT"),
    [fetchData, urls.client],
  );
  const fetchUnpaginateClient = useCallback(
    () => fetchData(urls.unpaginateClient, "SET_API_UNPAGINATE_CLIENT"),
    [fetchData, urls.unpaginateClient],
  );

  const fetchGeneralSettings = useCallback(
    () => fetchData(urls.generalSettings, "SET_API_GENERAL_SETTINGS"),
    [fetchData, urls.generalSettings],
  );
  const fetchUnpaginateGeneralSettings = useCallback(
    () =>
      fetchData(
        urls.unpaginateGeneralSettings,
        "SET_API_UNPAGINATE_GENERAL_SETTINGS",
      ),
    [fetchData, urls.unpaginateGeneralSettings],
  );

  // User / Customer module
  const fetchAllUsers = useCallback(
    () => fetchData(urls.allUsers, "SET_ALL_USERS"),
    [fetchData, urls.allUsers],
  );

  const fetchUnpaginateAllUsers = useCallback(
    () => fetchData(urls.unpaginateAllUsers, "SET_UNPAGINTE_ALL_USERS"),
    [fetchData, urls.unpaginateAllUsers],
  );

  const fetchCurrentUser = useCallback(async () => {
    const aT = localStorage.getItem(
      "operaPublicationSuperuserandstaffAccessToken",
    );
    if (aT) {
      try {
        const response = await fetch(urls.currentUser, {
          headers: {
            Authorization: `Bearer ${aT}`,
          },
        });
        const data = await response.json();
        dispatch({ type: "SET_CURRENT_USER_API", payload: data });
      } catch (error) {
        console.error("Error fetching current user:", error);
        dispatch({ type: "API_ERROR" });
      }
    }
  }, [urls.currentUser]);

  // Fetch current user every time
  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  return (
    <AppContext.Provider
      value={{
        ...state,
        fetchDistrict,
        fetchUpazila,

        fetchHome,
        fetchUnpaginateHome,
        fetchBanner,
        fetchUnpaginateBanner,
        fetchFeature,
        fetchUnpaginateFeature,

        fetchBook,
        fetchUnpaginateBook,
        fetchCategory,
        fetchUnpaginateCategory,
        fetchUnitType,
        fetchUnpaginateUnitType,

        fetchAuthors,
        fetchUnpaginateAuthors,

        fetchOperaSection,
        fetchUnpaginateOperaSection,
        fetchCount,
        fetchUnpaginateCount,
        fetchWritterChirkut,
        fetchUnpaginateWritterChirkut,
        fetchOperaClients,
        fetchUnpaginateOperaClients,

        fetchClient,
        fetchUnpaginateClient,
        fetchGeneralSettings,
        fetchUnpaginateGeneralSettings,

        fetchBlog,
        fetchUnpaginateBlog,

        fetchContact,
        fetchUnpaginateContact,

        fetchAllUsers,
        fetchUnpaginateAllUsers,
        fetchCurrentUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

const useApiContext = () => useContext(AppContext);

export { ApiContext, AppContext, useApiContext };
