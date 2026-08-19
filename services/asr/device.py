from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class DeviceConfig:
    device: str
    dtype_name: str


def select_device(torch_module=None) -> DeviceConfig:
    if torch_module is None:
        import torch as torch_module
    if torch_module.cuda.is_available():
        bf16 = bool(getattr(torch_module.cuda, "is_bf16_supported", lambda: False)())
        return DeviceConfig("cuda:0", "bfloat16" if bf16 else "float16")
    mps = getattr(getattr(torch_module, "backends", None), "mps", None)
    if mps is not None and mps.is_available():
        return DeviceConfig("mps", "float16")
    return DeviceConfig("cpu", "float32")
