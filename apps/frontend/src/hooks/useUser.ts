import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
	UpdateBackdrop200,
	UpdateProfilePicture200
} from "../api/generated/models";
import {
	getGetAllUsersQueryKey,
	getGetUserByIdQueryKey,
	useDeleteAccount,
	useGetAllUsers,
	useGetUserById,
	useUpdateUser
} from "../api/generated/endpoints/users/users";
import { api } from "../lib/api";
import { useParams, useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/auth.store";

export default function useUser() {
	const { userId } = useParams();
	const queryClient = useQueryClient();
	const clearSession = useAuthStore(state => state.clearSession);
	const navigate = useNavigate();

	const deleteAccount = useDeleteAccount({
		mutation: {
			onSuccess: async () => {
				await queryClient.cancelQueries();
				queryClient.clear();
				clearSession();
				navigate("/");
			}
		}
	});

	const updateUser = useUpdateUser({
		mutation: {
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getGetUserByIdQueryKey(userId ?? "")
				});
			}
		}
	});

	const updateUserPfp = useMutation({
		mutationFn: async (formData: FormData) => {
			const { data } = await api.patch<UpdateProfilePicture200>(
				"/api/users/update-pfp",
				formData
			);
			return data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: getGetUserByIdQueryKey(userId ?? "")
			});
			queryClient.invalidateQueries({ queryKey: getGetAllUsersQueryKey() });
		}
	});

	const updateUserBackdrop = useMutation({
		mutationFn: async (formData: FormData) => {
			const { data } = await api.patch<UpdateBackdrop200>(
				"/api/users/update-backdrop",
				formData
			);
			return data;
		},
		onSuccess: () => {
			console.log("Triggered");
			queryClient.invalidateQueries({
				queryKey: getGetUserByIdQueryKey(userId ?? "")
			});
		}
	});

	const getAllUsers = useGetAllUsers();
	const getUserById = useGetUserById(userId ?? "", {
		query: { enabled: !!userId }
	});

	return {
		getAllUsers,
		getUserById,
		updateUser,
		updateUserPfp,
		updateUserBackdrop,
		deleteAccount
	};
}
