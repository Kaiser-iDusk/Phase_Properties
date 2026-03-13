import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from thermopack import pcsaft
from thermopack.cubic import PengRobinson

_LLIM = 100
_RLIM = 600
_TLLIM = 299
_TRLIM = 300


def solve(mixture_comp):
    # Mixture composition
    z = np.array(mixture_comp)

    pcs = pcsaft.pcsaft("C1,NC4,NC10")
    pr = PengRobinson("C1,NC4,NC10")

    # Temperature sweep covering full dome
    T_range_L = np.linspace(_LLIM, _TLLIM, 500)
    T_range_R = np.linspace(_TRLIM, _RLIM, 500)

    bubble_pcs_L = []
    bubble_pcs_R = []
    dew_pcs_L = []
    dew_pcs_R = []

    bubble_pr_L = []
    bubble_pr_R = []
    dew_pr_L = []
    dew_pr_R = []

    for T in T_range_L:
        try:
            # Bubble pressure
            P_bub, y = pcs.bubble_pressure(T, z)
            bubble_pcs_L.append(P_bub/1e6)
        except:
            bubble_pcs_L.append(np.nan)

        try:
            P_bub, y = pr.bubble_pressure(T, z)
            bubble_pr_L.append(P_bub/1e6)
        except:
            bubble_pr_L.append(np.nan)

    for T in T_range_R:
        try:
            # Dew pressure
            P_dew, x = pcs.dew_pressure(T, z)
            dew_pcs_R.append(P_dew/1e6)
        except:
            dew_pcs_R.append(np.nan)

        try:
            P_dew, x = pr.dew_pressure(T, z)
            dew_pr_R.append(P_dew/1e6)
        except:
            dew_pr_R.append(np.nan)

    Te_pcs, Pe_pcs, cric_pcs = pcs.get_envelope_twophase(7e6, z, maximum_pressure=20e6, calc_criconden=True)
    Pe_pcs /= 1e6

    Te_pr, Pe_pr, cric_pr = pr.get_envelope_twophase(7e6, z, maximum_pressure=20e6, calc_criconden=True)
    Pe_pr /= 1e6

    result = []
    result.append({
        "T_range_L": T_range_L.tolist(),
        "bubble_pcs_L": bubble_pcs_L,
        "bubble_pr_L": bubble_pr_L,
        "T_range_R": T_range_R.tolist(),
        "dew_pcs_R": dew_pcs_R,
        "dew_pr_R": dew_pr_R,
        "Te_pcs": Te_pcs.tolist(),
        "Pe_pcs": Pe_pcs.tolist(),
        "Te_pr": Te_pr.tolist(),
        "Pe_pr": Pe_pr.tolist(),
    })
    return result

def save_plot(T_range_L, bubble_pcs_L, T_range_R, dew_pcs_R, bubble_pr_L, dew_pr_R, Te_pcs, Pe_pcs, Te_pr, Pe_pr, filepath):
    # Plot
    plt.figure(figsize=(7,5))

    T_range = np.concat((T_range_L,T_range_R))

    plt.plot(T_range_L, bubble_pcs_L, "--", color='red', label="PC-SAFT bubble")
    plt.plot(T_range_R, dew_pcs_R, "--", color='red', label="PC-SAFT dew")
    plt.plot(T_range_L, bubble_pr_L, "-", color='black', label="PR bubble")
    plt.plot(T_range_R, dew_pr_R, "-", color='black', label="PR dew")
    plt.plot(Te_pcs, Pe_pcs, "--", color='green', label='2-Phase PC-SAFT')
    plt.plot(Te_pr, Pe_pr, "-", color='blue', label='2-Phase PR')

    plt.xlabel("Temperature (K)")
    plt.ylabel("Pressure (MPa)")
    plt.xlim(100,600)
    plt.ylim(0,30)

    plt.legend()
    plt.grid(True)
    plt.tight_layout()
    plt.savefig(filepath)
    plt.close()