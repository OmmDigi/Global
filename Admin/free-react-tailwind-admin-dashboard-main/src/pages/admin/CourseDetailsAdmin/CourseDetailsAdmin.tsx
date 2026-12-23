import PageMeta from "../../../components/common/PageMeta";
import React, { useEffect, useRef, useState, useTransition } from "react";
import PageBreadcrumb from "../../../components/common/PageBreadCrumb";
import { useParams, useSearchParams } from "react-router-dom";
import ComponentCard from "../../../components/common/ComponentCard";
import Label from "../../../components/form/Label";
import { message } from "antd";
import { deleteFetcher, getFetcher, postFetcher } from "../../../api/fatcher";
import useSWRMutation from "swr/mutation";
import useSWR from "swr";
import BasicTableCourseDetailsAdmin from "../../../components/tables/BasicTables/BasicTableCourseDetailsAdmin";
import Input from "../../../components/form/input/InputField";
import dayjs from "dayjs";
import DatePicker from "react-datepicker";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { Loader, Trash2 } from "lucide-react";
import { emptyOrNull } from "../../../utils/emptyOrNull";
import { LATE_FINE, MONTHLY_PAYMENT } from "../../../constant";
// import { ReceiptIndianRupee } from "lucide-react";
// import { log } from "console";

const year = new Date().getFullYear();

const PAYMENT_DATE_KEY = "paymentDate";
const PAYMENT_MONTH_KEY = "paymentMonth";
const PAYMENT_MODE_KEY = "paymentMode";

const loadStoredDate = (key: string): Date | null => {
  const stored = localStorage.getItem(key);
  return stored ? new Date(stored) : null;
};

const saveStoredDate = (key: string, date: Date | null) => {
  if (date) localStorage.setItem(key, date.toISOString());
  else localStorage.removeItem(key);
};

const loadStoredValue = (key: string): string =>
  localStorage.getItem(key) || "";

const saveStoredValue = (key: string, value: string | null) => {
  if (value) localStorage.setItem(key, value);
  else localStorage.removeItem(key);
};

export default function CourseDetailsAdmin() {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const [isPending, startTransition] = useTransition();

  const paymentModeDropdownRef = useRef<
    Record<string, HTMLSelectElement | null>
  >({});

  const whilchFeeHeadDeleting = useRef(-1);

  const [searchParams] = useSearchParams();

  // const [feesStructure, setFeesStructure] = useState("");
  const [month, setMonth] = useState<{
    [key: number]: Date | null;
  }>({});
  const [enteredAmounts, setEnteredAmounts] = useState<any>("");
  const [enteredBillno, setEnteredBillno] = useState<string>("");
  // const [paymentMode, setPaymentMode] = useState<any>("");

  const [paymentMode, setPaymentMode] = useState<{
    [key: number]: "";
  }>({});
  const [selectedDates, setSelectedDates] = useState<{
    [key: number]: Date | null;
  }>({});

  // const [paymentMode, setPaymentMode] = useState("");
  // const [paymentDetails, setPaymentDetails] = useState("");

  const [maxValue, setMaxValue] = useState(0);
  const [formData, setFormData] = useState({
    fee_head_id: "",
    amount: "",
  });
  const [addFormData, setAddFormData] = useState({
    fee_head_id: "",
    amount: "",
    min_amount: 0,
  });

  // console.log("addFormData", addFormData);

  const { id } = useParams();
  // const [formId, setFormId] = useState(id);
  // const [searchBy, setSearchBy] = useState({
  //   type: "name",
  //   value: "",
  // });

  const [remarksPopup, setRemarksPopup] = useState<any>({}); // store open state per row
  const [remarksText, setRemarksText] = useState<any>({});
  const [activeRow, setActiveRow] = useState<number | null>(null);
  // const [editData] = useState<any>(null);
  const [editId, setEditId] = useState<[number, number] | null>(null);

  const feeHeadRef = useRef<HTMLDivElement>(null);
  const currentEditFeeHeadId = useRef<number>(0);

  const select = (id: number) => {
    setActiveRow(id);
  };

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const token = query.get("token");
    const category = query.get("category");
    if (token) localStorage.setItem("token", token);
    if (category) localStorage.setItem("category", category);
  }, []);

  // get Fees head
  const {
    data: feesStructure,
    isLoading: feesStructureLoading,
    mutate: refetch,
  } = useSWR(`api/v1/admission/${id}?${searchParams.toString()}`, getFetcher);

  const { data: feeHeadList } = useSWR(
    `api/v1/course/fee-head?${searchParams.toString()}`,
    getFetcher,
  );

  useEffect(() => {
    const ids =
      feesStructure?.data?.fee_structure_info?.map(
        (item: any) => item.fee_head_id,
      ) || [];
    if (!ids.length) return;

    const storedDate = loadStoredDate(PAYMENT_DATE_KEY);
    const storedMonth = loadStoredDate(PAYMENT_MONTH_KEY);
    const storedPaymentMode = loadStoredValue(PAYMENT_MODE_KEY);

    updateMonthlyPaymentBillNumber(MONTHLY_PAYMENT, storedMonth);
    // updateMonthlyPaymentBillNumber(LATE_FINE, storedMonth);

    setSelectedDates((prev) => {
      const updated = { ...prev };
      ids.forEach((fid: number) => {
        if (!(fid in updated)) updated[fid] = storedDate;
      });
      return updated;
    });

    setMonth((prev) => {
      const updated = { ...prev };
      ids.forEach((fid: number) => {
        if (!(fid in updated)) updated[fid] = storedMonth;
      });
      return updated;
    });

    setPaymentMode((prev: any) => {
      const updated = { ...prev };
      ids.forEach((fid: number) => {
        if (!(fid in updated)) updated[fid] = storedPaymentMode;
      });
      return updated;
    });
  }, [feesStructure]);

  //  if(!feesStructure?.data?.student_name){
  //     messageApi.open({
  //         type: "error",
  //         content: "Invalid Forn ID",
  //       });
  //  }
  // admin payment
  const { trigger: create } = useSWRMutation(
    `api/v1/payment/add`,
    (url, { arg }) => postFetcher(url, arg),
  );

  const { trigger: addCreate } = useSWRMutation(
    `api/v1/admission/fee-head`,
    (url, { arg }) => postFetcher(url, arg),
  );

  const { trigger: deleteFeeHead, isMutating } = useSWRMutation(
    `api/v1/admission`,
    (url, { arg }: { arg: { formid: number; feeheadid: number } }) =>
      deleteFetcher(`${url}/${arg.formid}/${arg.feeheadid}`), // arg contains the id
  );

  //
  if (feesStructureLoading) {
    return <div className="text-gray-800 dark:text-gray-200">Loading ...</div>;
  }

  const handleBillnoChange = (e: any, item: any) => {
    const value = e.target.value;
    const id = item.fee_head_id;

    setEnteredBillno((prev: any) => ({
      ...prev,
      [id]: value,
    }));
  };
  const handleAmountChange = (e: any, item: any) => {
    const value = e.target.value;
    const id = item.fee_head_id;

    setEnteredAmounts((prev: any) => ({
      ...prev,
      [id]: value,
    }));
  };
  const handlePaymentType = (e: any, item : any) => {
    const value = e.target.value;
    // const id = item.fee_head_id;
    const ids =
      feesStructure?.data?.fee_structure_info?.map(
        (item: any) => item.fee_head_id,
      ) || [];

    setPaymentMode((prev: any) => {
      const updated = { ...prev };
      ids.forEach((fid: number) => {
        updated[fid] = value;
      });
      saveStoredValue(PAYMENT_MODE_KEY, updated[item.fee_head_id] || "");
      return updated;
    });
  };

  // picking a date/month on one fee head applies it to every fee head row;
  // localStorage is only written when the payment is actually submitted
  const handleDateChange = (date: Date | null) => {
    const ids =
      feesStructure?.data?.fee_structure_info?.map(
        (item: any) => item.fee_head_id,
      ) || [];
    setSelectedDates((prev) => {
      const updated = { ...prev };
      ids.forEach((fid: number) => {
        updated[fid] = date;
      });
      return updated;
    });
  };

  const updateMonthlyPaymentBillNumber = (
    feeHeadId: number,
    date: Date | null,
  ) => {
    const history = feesStructure?.data?.payments_history || [];

    if (feeHeadId === MONTHLY_PAYMENT) {
      const prevMonth = dayjs(date).subtract(1, "month").format("YYYY-MM");
      const match = history.find(
        (p: any) =>
          p.fee_head_id == MONTHLY_PAYMENT &&
          dayjs(p.month).format("YYYY-MM") === prevMonth,
      );
      if (match) {
        const nextBillNo = Number.isNaN(Number(match.bill_no))
          ? match.bill_no
          : Number(match.bill_no) + 1;
        setEnteredBillno((prev: any) => ({
          ...prev,
          [MONTHLY_PAYMENT]: String(nextBillNo),
          [LATE_FINE]: String(nextBillNo),
        }));
      } else {
        setEnteredBillno((prev: any) => ({
          ...prev,
          [MONTHLY_PAYMENT]: "",
          [LATE_FINE]: "",
        }));
      }
    } else if (feeHeadId === LATE_FINE) {
      const selectedMonth = dayjs(date).format("YYYY-MM");
      const match = history.find(
        (p: any) =>
          p.fee_head_id == MONTHLY_PAYMENT &&
          dayjs(p.month).format("YYYY-MM") === selectedMonth,
      );
      if (match) {
        setEnteredBillno((prev: any) => ({
          ...prev,
          // [MONTHLY_PAYMENT]: String(match.bill_no),
          [LATE_FINE]: String(match.bill_no),
        }));
      } else {
        setEnteredBillno((prev: any) => ({
          ...prev,
          [LATE_FINE]: "",
        }));
      }
    }
  };

  const handleMonthChange = (feeHeadId: number, date: Date | null) => {
    const ids =
      feesStructure?.data?.fee_structure_info?.map(
        (item: any) => item.fee_head_id,
      ) || [];
    setMonth((prev) => {
      const updated = { ...prev };
      ids.forEach((fid: number) => {
        updated[fid] = date;
      });
      return updated;
    });

    if (!date) return;
    updateMonthlyPaymentBillNumber(feeHeadId, date);
  };

  // const onChange = (e: any) => {
  //   setPaymentMode(e.target.value);
  // };
  // const FormSearch = (e: any) => {
  //   const { value } = e.target;
  //   const split1 = value.split("/");
  //   const split_value = split1[split1.length - 1];
  //   setFormId(split_value);
  // };

  // const handleFormSearch = () => {
  //   // navigate(`/courseDetailsAdmin/${formId}`);
  //   // refetch(`api/v1/admission/${formId}`);
  //   // console.log("formSearch", formId);
  // };

  const handleSearchByForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const searchBy = formData.get("search_by");
    const searchByValue = formData.get("search_by_value")?.toString();

    if (!searchByValue || searchByValue.trim() == "") {
      return alert("Enter a form id to search");
    }

    const split1 = searchByValue.split("/");
    const split_value = split1[split1.length - 1];

    if (searchBy?.toString() === "form_id") {
      navigate(`/courseDetailsAdmin/${split_value}`);
    }
  };

  const doPayment = async (dataToSend: any) => {
    try {
      const response = await create(dataToSend);
      messageApi.open({
        type: "success",
        content: response.message,
      });
      refetch();
      // setEnteredAmounts("");
      // setEnteredBillno("");
      // setPaymentMode("");
      setEditId(null);
      // setPaymentDetails("");
      // refatch(`api/v1/admission/${id}`, undefined, { revalidate: true });
      // const response = await getFetcher(`{api/v1/admission/${id}}`);
    } catch (error: any) {
      const err = error as AxiosError<any>;
      if (err.status == 409) {
        if (confirm(error.response?.data?.message)) {
          startTransition(async () => {
            await doPayment({ ...dataToSend, do_continue: true });
          });
        }
      } else {
        messageApi.open({
          type: "error",
          content: error.response?.data?.message,
        });
      }
    }
  };

  const handleSubmit2 = (e: any) => {
    e.preventDefault();

    const fee_structure_info = feesStructure?.data?.fee_structure_info?.map(
      (item: any) => ({
        fee_head_id: item.fee_head_id,
        custom_min_amount: enteredAmounts[item.fee_head_id] || 0,
        bill_no: enteredBillno[item.fee_head_id] || null,
        payment_mode: paymentMode[item.fee_head_id] || null,
        month: dayjs(month[item.fee_head_id]).format("YYYY-MM") || null,
        payment_date: selectedDates[item.fee_head_id]
          ? dayjs(selectedDates[item.fee_head_id]).format("YYYY-MM-DD")
          : null,
      }),
    );

    const finalFormData = {
      form_id: id,
      // payment_mode: paymentMode,
      // payment_details: paymentDetails ? paymentDetails : null,
      fee_structure_info,
    };

    const firstFeeHeadId =
      feesStructure?.data?.fee_structure_info?.[0]?.fee_head_id;
    saveStoredDate(PAYMENT_DATE_KEY, selectedDates[firstFeeHeadId] || null);
    saveStoredDate(PAYMENT_MONTH_KEY, month[firstFeeHeadId] || null);
    saveStoredValue(PAYMENT_MODE_KEY, paymentMode[firstFeeHeadId] || null);

    startTransition(async () => {
      await doPayment(finalFormData as any);
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      form_id: id,

      fee_structure_info: [
        {
          fee_head_id: formData.fee_head_id,
          custom_min_amount: formData.amount,
          payment_mode: "Discount",
          payment_details: "Discount",
        },
      ],
    };

    try {
      const response = await create(payload as any);

      messageApi.open({
        type: "success",
        content: response.message,
      });
      refetch();
      setFormData({
        fee_head_id: "",
        amount: "",
      });
    } catch (error: any) {
      messageApi.open({
        type: "error",
        content: error.response?.data?.message,
      });
    }
  };

  const handleAddAmountChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setAddFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddAmountSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      form_id: id,
      fee_head_id: addFormData.fee_head_id,
      amount: addFormData.amount,
      min_amount: addFormData.min_amount,
    };

    try {
      const response = await addCreate(payload as any);
      messageApi.open({
        type: "success",
        content: response.message,
      });
      refetch();
      setAddFormData({
        fee_head_id: "",
        amount: "",
        min_amount: 0,
      });
    } catch (error: any) {
      messageApi.open({
        type: "error",
        content: error.response?.data?.message,
      });
    }
  };

  // Handle save per row
  const handleRowSave = (item: any) => {
    paymentModeDropdownRef.current[item.fee_head_id]?.focus();
    const fee_structure_info = [
      {
        fee_head_id: item.fee_head_id,
        // fee_head_name: item.fee_head_name,
        payment_mode: paymentMode[item.fee_head_id] || "",
        bill_no: enteredBillno[item.fee_head_id] || "",
        custom_min_amount: enteredAmounts[item.fee_head_id] || "",
        payment_date: selectedDates[item.fee_head_id]
          ? dayjs(selectedDates[item.fee_head_id]).format("YYYY-MM-DD")
          : null,
        month: dayjs(month[item.fee_head_id]).format("YYYY-MM") || null,
        payment_details: remarksText[item.fee_head_id] || "",
      },
    ];

    const finalFormData = {
      type: "add",
      form_id: id,
      // payment_mode: paymentMode,
      // payment_details: paymentDetails ? paymentDetails : null,
      fee_structure_info,
    };

    setRemarksPopup((prev: any) => ({ ...prev, [item.fee_head_id]: false }));
    setRemarksText((prev: any) => ({ ...prev, [item.fee_head_id]: null }));

    saveStoredDate(PAYMENT_DATE_KEY, selectedDates[item.fee_head_id] || null);
    saveStoredDate(PAYMENT_MONTH_KEY, month[item.fee_head_id] || null);
    saveStoredValue(PAYMENT_MODE_KEY, paymentMode[item.fee_head_id] || null);

    startTransition(async () => {
      await doPayment(finalFormData as any);
    });
  };

  const handleEdit = (fee: any) => {
    feeHeadRef.current?.scrollIntoView({ behavior: "smooth" });
    paymentModeDropdownRef.current[fee.fee_head_id]?.focus();
    currentEditFeeHeadId.current = fee.fee_head_id;
    setEditId([fee?.id, fee?.fee_head_id]);
    const feeList =
      feesStructure?.data?.fee_structure_info || feesStructure || [];

    // find the matching record by fee_head_id
    const existingFee = feeList.find(
      (item: any) => Number(item.fee_head_id) === Number(fee.fee_head_id),
    );

    if (!existingFee) {
      console.warn("No matching fee head found");
      return;
    }
    // Set state for this specific fee row (populate all inputs)
    setEnteredAmounts((prev: any) => ({
      ...prev,
      [fee.fee_head_id]: fee.amount || "",
    }));

    setEnteredBillno((prev: any) => ({
      ...prev,
      [fee.fee_head_id]: fee.bill_no || "",
    }));

    setPaymentMode((prev: any) => ({
      ...prev,
      [fee.fee_head_id]: fee.mode || "",
    }));

    setSelectedDates((prev: any) => ({
      ...prev,
      [fee.fee_head_id]: fee.payment_date ? new Date(fee.payment_date) : null,
    }));

    setRemarksText((prev: any) => ({ ...prev, [fee.fee_head_id]: fee.remark }));

    // for Monthly fees only — set month picker
    if ((fee.fee_head_id == 4 || fee.fee_head_id == 5) && fee.month) {
      const parsedMonth = new Date(Date.parse(fee.month.replace(",", "")));
      setMonth((prev: any) => ({
        ...prev,
        [fee.fee_head_id]: parsedMonth,
      }));
    }
  };

  const handleUpdate = async (item: any) => {
    const fee_structure_info = [
      {
        id: editId?.[0],
        fee_head_id: item.fee_head_id,
        payment_mode: paymentMode[item.fee_head_id] || "",
        bill_no: enteredBillno[item.fee_head_id] || "",
        custom_min_amount: enteredAmounts[item.fee_head_id] || "",
        payment_date: selectedDates[item.fee_head_id]
          ? dayjs(selectedDates[item.fee_head_id]).format("YYYY-MM-DD")
          : null,
        month: dayjs(month[item.fee_head_id]).format("YYYY-MM") || null,
        payment_details: remarksText[item.fee_head_id] || "",
      },
    ];

    const finalFormData = {
      type: "update",
      form_id: id,
      // payment_mode: paymentMode,
      // payment_details: paymentDetails ? paymentDetails : null,
      fee_structure_info,
    };

    // try {
    //   const response = await update(finalFormData as any);
    //   refetch();
    //   messageApi.open({
    //     type: "success",
    //     content: response.message,
    //   });

    //   setEnteredAmounts("");
    //   setEnteredBillno("");
    //   setPaymentMode("");
    //   setEditId(null);
    // } catch (error: any) {
    //   messageApi.open({
    //     type: "error",
    //     content: error.response?.data?.message,
    //   });
    // }

    setRemarksPopup((prev: any) => ({ ...prev, [item.fee_head_id]: false }));
    setRemarksText((prev: any) => ({ ...prev, [item.fee_head_id]: null }));

    saveStoredDate(PAYMENT_DATE_KEY, selectedDates[item.fee_head_id] || null);
    saveStoredDate(PAYMENT_MONTH_KEY, month[item.fee_head_id] || null);
    saveStoredValue(PAYMENT_MODE_KEY, paymentMode[item.fee_head_id] || null);

    startTransition(async () => {
      await doPayment(finalFormData as any);
    });
  };

  const handleRemoveFeeHead = async (fee_head_id: number) => {
    if (
      !confirm(
        "After removing this fee head all payment list related to this fee head will remove. are you sure you want to continue ?",
      )
    )
      return;

    whilchFeeHeadDeleting.current = fee_head_id;
    try {
      const response = await deleteFeeHead({
        formid: parseInt(id ?? "0"),
        feeheadid: fee_head_id,
      });
      messageApi.open({
        type: "success",
        content: response?.message,
      });
      refetch();
    } catch (error) {
      const err = error as AxiosError<any>;
      messageApi.open({
        type: "error",
        content: err.response?.data?.message,
      });
    }
  };

  const fees_structure_table = feesStructure?.data?.payments_history;
  return (
    <>
      {contextHolder}
      <PageMeta
        title=" Dashboard Ecommerce Dashboard |  "
        description="This is  Dashboard Ecommerce Dashboard page for TailAdmin -  Dashboard Tailwind CSS Admin Dashboard Template"
      />
      <button
        onClick={() => window.history.back()}
        className="px-4 py-2 mb-4 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-100 rounded-lg shadow"
      >
        ← Back
      </button>

      <form
        onSubmit={handleSearchByForm}
        className="flex justify-center items-center gap-5 "
      >
        <div>
          <label className="block text-sm text-start text-gray-500 mb-1">
            Search By
          </label>
          <select
            name="search_by"
            className="w-full px-3 py-2 border dark:bg-gray-800 dark:text-white border-gray-500 rounded-md"
          >
            <option value="form_id">Form Id</option>
            {/* <option value="name">Name</option> */}
          </select>
        </div>
        <div>
          <label className="block text-sm text-start text-gray-500 mb-1">
            Value
          </label>
          <input
            type="text"
            name="search_by_value"
            // onChange={FormSearch}
            placeholder="Value"
            className="w-full px-3 py-2 border dark:bg-gray-800 dark:text-white border-gray-500 rounded-md"
          />
        </div>
        <div className="flex py-1 justify-end mt-5">
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg shadow-md transition"
            // onClick={handleFormSearch}
            type="submit"
          >
            Search
          </button>
        </div>
      </form>
      <PageBreadcrumb pageTitle="Course Details" link="admissionAdmin" />
      <h1 className="text-gray-800 dark:text-amber-50 text-3xl mb-15">
        {feesStructure?.data?.form_name}
      </h1>

      <div className="grid grid-cols-2 gap-6 xl:grid-cols-[65%-35%]">
        <ComponentCard title="Profile">
          <div className="space-y-6">
            <div className=" font-medium flex justify-center text-gray-500 text-theme-xs dark:text-gray-400 mb-10">
              <img
                src={emptyOrNull(
                  feesStructure?.data?.student_image,
                  "/images/chat/chat.jpg",
                )}
                alt="/images/chat/chat.jpg"
                className="h-30 w-30 rounded-full"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <div>
                <Label htmlFor="inputTwo">
                  Name : {feesStructure?.data?.student_name}{" "}
                </Label>
              </div>
              <div>
                <Label htmlFor="inputTwo">
                  Email : {feesStructure?.data?.email}{" "}
                </Label>
              </div>
              <div>
                <Label htmlFor="inputTwo">
                  Phone No : {feesStructure?.data?.ph_no}{" "}
                </Label>
              </div>
              <div>
                <Label>Course : {feesStructure?.data?.course_name} </Label>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <div>
                <Label htmlFor="inputTwo">
                  Session : {feesStructure?.data?.session_name}{" "}
                </Label>
              </div>
              <div>
                <Label>Batch : {feesStructure?.data?.batch_name} </Label>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <div>
                <Label htmlFor="inputTwo">
                  Total Fees : {feesStructure?.data?.course_fee}
                </Label>
              </div>
              <div>
                <Label>
                  Due Amount :{" "}
                  <span
                    className={`${
                      Number(feesStructure?.data?.due_amount) === 0
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {feesStructure?.data?.due_amount}
                  </span>{" "}
                </Label>
              </div>
              <div>
                <Label htmlFor="inputTwo">
                  Total Collected Fee :{" "}
                  <span className="font-semibold text-green-500">
                    {/* {parseFloat(feesStructure?.data?.course_fee ?? "0.00") -
                      parseFloat(feesStructure?.data?.due_amount ?? "0.00")} */}
                    {feesStructure?.data?.total_collection}
                  </span>
                </Label>
              </div>
              <div>
                <Label htmlFor="inputTwo">
                  Total Course Duration : {feesStructure?.data?.duration}
                </Label>
              </div>
              {feesStructure?.data?.total_discount ? (
                <div>
                  <Label
                    htmlFor={`inputTwo`}
                    className={`${
                      Number(feesStructure?.data?.total_discount) === 0
                        ? "dark:text-green-500 text-orange-500"
                        : "dark:text-orange-400 text-orange-500"
                    }`}
                  >
                    Total Discount : {feesStructure?.data?.total_discount}
                  </Label>
                </div>
              ) : (
                ""
              )}
              <div>
                <Label htmlFor="inputTwo">
                  Admission Date : {feesStructure?.data?.admission_date}
                </Label>
              </div>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-6"></div>
          </div>
        </ComponentCard>
        <div className="space-y-6 ">
          <ComponentCard title="Discount Section">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                <div>
                  <Label htmlFor="inputTwo">Choose Fee</Label>
                  <select
                    name="fee_head_id"
                    value={formData.fee_head_id}
                    onChange={(e) => {
                      const selected =
                        feesStructure?.data?.fee_structure_info.find(
                          (opt: any) =>
                            opt.fee_head_id === Number(e.target.value),
                        );
                      setFormData((prev) => ({
                        ...prev,
                        fee_head_id: e.target.value,
                      }));
                      if (selected) setMaxValue(selected.due_amount); // ✅ set max value here
                    }}
                    className="w-full px-3 py-3   bg-gray-100  pl-2.5 pr-2 text-sm  hover:border-gray-200   dark:hover:border-gray-800    border-gray-600 rounded-md dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-300 text-gray-700"
                  >
                    <option value="">Choose</option>
                    {feesStructure?.data?.fee_structure_info?.map(
                      (opt: any, i: number) => (
                        <option key={i} value={opt.fee_head_id}>
                          {opt.fee_head_name}
                        </option>
                      ),
                    )}
                  </select>
                </div>
                <div>
                  <Label htmlFor="inputTwo">Discount Amount</Label>
                  <Input
                    type="number"
                    name="amount"
                    max={`${maxValue}`}
                    placeholder="discount"
                    value={formData.amount}
                    onChange={handleChange}
                    className="flex-1 border px-3 py-1 rounded-md"
                  />
                </div>
              </div>
              <div className="flex justify-center">
                <button
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </ComponentCard>

          <ComponentCard title="Add extra Fees">
            <form onSubmit={handleAddAmountSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-x-6 gap-y-4 xl:grid-cols-2">
                <div>
                  <Label htmlFor="inputTwo">Choose Fee</Label>
                  <select
                    name="fee_head_id"
                    value={addFormData.fee_head_id}
                    onChange={(e) => {
                      // const selected = feeHeadList?.data?.find(
                      //   (opt: any) => opt.id === Number(e.target.value),
                      // );
                      const oldFeeInfo =
                        feesStructure.data.fee_structure_info.find(
                          (item: any) => item.fee_head_id == e.target.value,
                        );
                      setAddFormData({
                        fee_head_id: e.target.value,
                        amount: oldFeeInfo?.price ?? 0,
                        min_amount: oldFeeInfo?.min_amount ?? 0,
                      });
                      if (oldFeeInfo) setMaxValue(oldFeeInfo.due_amount); // ✅ set max value here
                    }}
                    className="w-full px-3 py-3   bg-gray-100  pl-2.5 pr-2 text-sm  hover:border-gray-200   dark:hover:border-gray-800    border-gray-600 rounded-md dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-300 text-gray-700"
                  >
                    <option value="">Choose</option>
                    {feeHeadList?.data?.map((opt: any, i: number) => (
                      <option key={i} value={opt.id}>
                        {opt.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="inputTwo"> Amount</Label>
                  <Input
                    type="number"
                    name="amount"
                    // max={`${maxValue}`}
                    placeholder="Amount"
                    value={addFormData.amount}
                    onChange={handleAddAmountChange}
                    className="flex-1 border px-3 py-1 rounded-md"
                  />
                </div>
                <div>
                  <Label htmlFor="inputTwo"> Min Amount</Label>
                  <Input
                    type="number"
                    name="min_amount"
                    // max={`${maxValue}`}
                    placeholder="Min Amount"
                    value={addFormData.min_amount}
                    onChange={handleAddAmountChange}
                    className="flex-1 border px-3 py-1 rounded-md"
                  />
                </div>
              </div>
              <div className="flex justify-center">
                <button
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </ComponentCard>
        </div>
      </div>

      <div
        ref={feeHeadRef}
        className="grid grid-cols-1 mt-2 gap-6 xl:grid-cols-1"
      >
        <div className="space-y-6 ">
          <ComponentCard title="Fees head" childClassName="!p-0 sm:!p-0">
            <div className="space-y-1">
              <form onSubmit={handleSubmit2} className="space-y-6">
                <div className="p-2 dark:text-gray-200  shadow-sm  ">
                  <div className="space-y-6">
                    {/* <div className="text-lg font-bold">
                                  Total Selected Amount: ₹{totalAmount}
                                </div> */}
                    {feesStructure?.data?.fee_structure_info
                      // for monthly fees at bottom
                      // ?.sort((a: any, b: any) => {
                      //   if (a.fee_head_id === 4) return 1;
                      //   if (b.fee_head_id === 4) return -1;
                      //   return 0;
                      // })
                      ?.map((item: any, index: number) => {
                        return (
                          <div
                            key={item.fee_head_id}
                            onClick={() => select(index)}
                            className={`flex flex-col cursor-pointer px-6 ${
                              activeRow === index ||
                              currentEditFeeHeadId.current == item.fee_head_id
                                ? "bg-gray-700  pt-2 pb-2"
                                : ""
                            }`}
                          >
                            <div className="flex justify-between gap-3.5">
                              <button
                                disabled={
                                  whilchFeeHeadDeleting.current ==
                                    item.fee_head_id && isMutating
                                }
                                onClick={() =>
                                  handleRemoveFeeHead(item.fee_head_id)
                                }
                                type="button"
                              >
                                {whilchFeeHeadDeleting.current ==
                                  item.fee_head_id && isMutating ? (
                                  <Loader className="animate-spin" />
                                ) : (
                                  <Trash2 className="text-red-500" size={20} />
                                )}
                              </button>

                              <div className="flex flex-col w-full gap-1">
                                <label className="flex-1 text-xl">
                                  {index + 1}. {item.fee_head_name}
                                </label>
                                <div className={`flex gap-5  `}>
                                  <div className="flex gap-2 text-sm justify-items-center text-gray-400">
                                    <span className="items-start flex">
                                      {" "}
                                      {/* <ReceiptIndianRupee size={16} /> */}
                                      Fees :
                                    </span>
                                    <span className="items-end">
                                      ₹ {item.price}
                                    </span>
                                  </div>
                                  <div className="flex gap-5 text-sm justify-items-center">
                                    <span className="items-start text-gray-400">
                                      Due Fees :
                                    </span>
                                    <span
                                      className={
                                        Number(item?.due_amount) === 0
                                          ? "text-green-500 items-end"
                                          : "text-red-500 items-end"
                                      }
                                    >
                                      ₹ {item.due_amount}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="mr-1">
                                <select
                                  ref={(el) => {
                                    paymentModeDropdownRef.current[
                                      item.fee_head_id
                                    ] = el;
                                  }}
                                  name="payment_mode"
                                  value={
                                    paymentMode[item.fee_head_id] || ""
                                    // (item.fee_head_id ==
                                    // Number(editData?.fee_head_id)
                                    //   ? editData?.mode
                                    //   : "")
                                  }
                                  onChange={(e) => handlePaymentType(e, item)}
                                  className="w-25 px-2 py-2 text-sm font-semibold cursor-pointer rounded-md border-2 border-amber-600 bg-amber-200 text-gray-900 shadow-md hover:bg-amber-300 hover:border-amber-700 dark:bg-amber-400 dark:border-amber-200 dark:text-gray-900 dark:hover:bg-amber-300 focus:outline-none focus:ring-4 focus:ring-blue-600"
                                >
                                  <option value="">Mode</option>
                                  <option value="Online">Online</option>
                                  <option value="Cash">Cash</option>
                                  <option value="Cheque">Cheque</option>
                                  <option value="Discount">Discount</option>
                                </select>
                              </div>
                              {item.fee_head_id == 4 ||
                              item.fee_head_id == 5 ? null : (
                                <div className="mr-2 text-gray-500 flex flex-col dark:text-gray-400">
                                  <DatePicker
                                    selected={
                                      selectedDates[item.fee_head_id] ||
                                      new Date(`${year}-01-01`)
                                    }
                                    onChange={(date: Date | null) =>
                                      handleDateChange(date)
                                    }
                                    dateFormat="dd-MM-yyyy"
                                    className="w-25 px-1 py-1 font-semibold cursor-pointer rounded-md border-2 border-sky-700 bg-sky-200 text-gray-900 shadow-md hover:bg-sky-300 hover:border-sky-800 dark:bg-sky-300 dark:border-sky-100 dark:text-gray-900 dark:hover:bg-sky-200 focus:outline-none focus:ring-4 focus:ring-blue-800"
                                    placeholderText="dd-mm-yyyy"
                                  />
                                </div>
                              )}
                              <div>
                                {item.fee_head_id == 4 ||
                                item.fee_head_id == 5 ? (
                                  <div className="flex ">
                                    <DatePicker
                                      name="fee_head_id"
                                      selected={month[item.fee_head_id] || null}
                                      onChange={(date: Date | null) =>
                                        handleMonthChange(
                                          item.fee_head_id,
                                          date,
                                        )
                                      }
                                      dateFormat="MM-yyyy"
                                      showMonthYearPicker
                                      className="border w-30  border-gray-300 dark:border-gray-300 dark:text-gray-200 rounded-md px-1 py-1 mr-2 mt-1 text-sm"
                                      autoComplete="off"
                                      placeholderText="Select Month"
                                    />
                                    <div className=" text-gray-500 flex flex-col dark:text-gray-400">
                                      <DatePicker
                                        selected={
                                          selectedDates[item.fee_head_id] ||
                                          new Date(`${year}-01-01`)
                                        }
                                        onChange={(date: Date | null) =>
                                          handleDateChange(date)
                                        }
                                        dateFormat="dd-MM-yyyy"
                                        className="w-25 mr-2 px-1 py-1 font-semibold cursor-pointer rounded-md border-2 border-sky-700 bg-sky-200 text-gray-900 shadow-md hover:bg-sky-300 hover:border-sky-800 dark:bg-sky-300 dark:border-sky-100 dark:text-gray-900 dark:hover:bg-sky-200 focus:outline-none focus:ring-4 focus:ring-blue-800"
                                        placeholderText="dd-mm-yyyy"
                                      />
                                    </div>
                                  </div>
                                ) : null}
                              </div>

                              <div>
                                <input
                                  type="text"
                                  value={enteredBillno[item.fee_head_id] || ""}
                                  onChange={(e) => handleBillnoChange(e, item)}
                                  className="w-24 px-1 text-sm py-1 mt-1 mr-2 border border-blue-400 rounded"
                                  placeholder="Bill-No"
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                      e.preventDefault();
                                      handleUpdate(item);
                                    }
                                  }}
                                />
                              </div>
                              <div>
                                <input
                                  type="number"
                                  max={item?.due_amount}
                                  value={
                                    enteredAmounts[item.fee_head_id] ||
                                    enteredAmounts
                                  }
                                  onChange={(e) => handleAmountChange(e, item)}
                                  className="w-22 px-2 py-1 border border-amber-400 rounded"
                                  placeholder="Amount"
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                      e.preventDefault();
                                      handleUpdate(item);
                                    }
                                  }}
                                />
                              </div>

                              {/* Individual Save Button */}
                              <div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setRemarksPopup((prev: any) => ({
                                      ...prev,
                                      [item.fee_head_id]:
                                        !prev[item.fee_head_id],
                                    }))
                                  }
                                  className="bg-green-400 hover:bg-green-500 m-1 text-white px-1 py-1 rounded-md text-xs"
                                >
                                  Remark
                                </button>
                              </div>
                              <div>
                                {editId?.[1] == item.fee_head_id ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      handleUpdate(item);
                                    }}
                                    className="bg-indigo-500 cursor-pointer hover:bg-indigo-600 text-white px-2 py-1 rounded"
                                  >
                                    Update
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    disabled={isPending}
                                    onClick={() => {
                                      handleRowSave(item);
                                    }}
                                    className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded"
                                  >
                                    {isPending ? (
                                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                      "Save"
                                    )}
                                  </button>
                                )}
                              </div>
                            </div>

                            {/* Popup (inline textarea) */}
                            {remarksPopup[item.fee_head_id] && (
                              <div className="mt-2 ml-8 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                                <label className="block mb-1 font-medium">
                                  Remarks for {item.fee_head_name}
                                </label>
                                <textarea
                                  rows={3}
                                  value={remarksText[item.fee_head_id] || ""}
                                  onChange={(e) =>
                                    setRemarksText((prev: any) => ({
                                      ...prev,
                                      [item.fee_head_id]: e.target.value,
                                    }))
                                  }
                                  className="w-full border rounded px-3 py-2 text-gray-700 dark:text-gray-200"
                                  placeholder="Enter remarks..."
                                />
                                <div className="mt-2 flex gap-3">
                                  {editId?.[1] == item.fee_head_id ? (
                                    <div
                                      onClick={() => handleUpdate(item)}
                                      className="px-2 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition cursor-pointer"
                                    >
                                      Update
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      disabled={isPending}
                                      onClick={() => handleRowSave(item)}
                                      className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded"
                                    >
                                      {isPending ? (
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                      ) : (
                                        "Save"
                                      )}
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setRemarksPopup((prev: any) => ({
                                        ...prev,
                                        [item.fee_head_id]: false,
                                      }))
                                    }
                                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-1 rounded"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}

                    {/* {paymentMode === "Online" && ( */}
                    {/* <div className="mt-4">
                      <label className="block mb-1 font-medium">Remarks</label>
                      <textarea
                        rows={3}
                        value={paymentDetails}
                        onChange={(e) => setPaymentDetails(e.target.value)}
                        className="w-full border rounded px-4 py-2 text-gray-700 dark:text-gray-400 "
                        placeholder="Remarks"
                      />
                    </div> */}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-1 gap-6 hidden">
                  <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg shadow-sm">
                    <div className="space-x-4">
                      <div className="flex flex-wrap justify-center font-bold items-center gap-10">
                        <button
                          type="submit"
                          disabled={isPending}
                          // onClick={mutateClick}
                          className="bg-blue-200 p-4 hover:bg-blue-400 hover:text-gray-100 text-lg rounded-4xl"
                        >
                          {isPending ? (
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            "  Click For Payment "
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </ComponentCard>
        </div>
      </div>

      <BasicTableCourseDetailsAdmin
        fees_structure_table={fees_structure_table}
        refetch={refetch}
        formId={id}
        onEdit={handleEdit}
      />
    </>
  );
}
